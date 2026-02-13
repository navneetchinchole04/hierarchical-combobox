import { useState, useEffect, useRef } from "react";

type Node = {
  id: string;
  label: string;
  parentId: string | null;
  hasChildren: boolean;
};

function fakeFetchChildren(parentId: string): Promise<Node[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random error
      if (Math.random() < 0.1) {
        reject(new Error("Failed to load children"));
        return;
      }

      const children: Node[] = [];

      for (let i = 0; i < 5; i++) {
        children.push({
          id: `${parentId}-${i}`,
          label: `Child ${parentId}-${i}`,
          parentId,
          hasChildren: Math.random() > 0.5,
        });
      }

      resolve(children);
    }, 500);
  });
}

type ComboboxProps = {
  highContrast?: boolean;
};

export function Combobox({ highContrast = false }: ComboboxProps) {
  const [nodes, setNodes] = useState<Record<string, Node>>({});
  const [childrenMap, setChildrenMap] = useState<Record<string, string[]>>({
    root: [],
  });

  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const ROW_HEIGHT = 32;
  const CONTAINER_HEIGHT = 300;

  // 🔥 Initial root load
  useEffect(() => {
    const rootNodes: Node[] = [];

    for (let i = 0; i < 20; i++) {
      rootNodes.push({
        id: `parent-${i}`,
        label: `Parent ${i}`,
        parentId: null,
        hasChildren: true,
      });
    }

    const nodeMap: Record<string, Node> = {};
    const rootIds: string[] = [];

    rootNodes.forEach((n) => {
      nodeMap[n.id] = n;
      rootIds.push(n.id);
    });

    setNodes(nodeMap);
    setChildrenMap({ root: rootIds });
  }, []);

  const loadChildren = async (id: string) => {
    if (childrenMap[id]) return;

    setLoading((prev) => new Set(prev).add(id));
    setError(null);

    try {
      const children = await fakeFetchChildren(id);

      setNodes((prev) => {
        const updated = { ...prev };
        children.forEach((c) => {
          updated[c.id] = c;
        });
        return updated;
      });

      setChildrenMap((prev) => ({
        ...prev,
        [id]: children.map((c) => c.id),
      }));
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error");
      }
    } finally {
      setLoading((prev) => {
        const updated = new Set(prev);
        updated.delete(id);
        return updated;
      });
    }
  };

  const toggleExpand = (id: string) => {
    const newSet = new Set(expanded);

    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
      loadChildren(id);
    }

    setExpanded(newSet);
  };

  const flattenTree = () => {
    const result: { id: string; depth: number }[] = [];

    const traverse = (parentId: string | null, depth: number) => {
      const ids =
        parentId === null
          ? childrenMap["root"] || []
          : childrenMap[parentId] || [];

      ids.forEach((id) => {
        result.push({ id, depth });

        if (expanded.has(id)) {
          traverse(id, depth + 1);
        }
      });
    };

    traverse(null, 0);
    return result;
  };

  const flatNodes = flattenTree();

  const containerStyle: React.CSSProperties = {
    height: CONTAINER_HEIGHT,
    overflowY: "auto",
    border: "1px solid",
    borderColor: highContrast ? "white" : "gray",
    backgroundColor: highContrast ? "black" : "white",
    color: highContrast ? "white" : "black",
  };

  return (
    <div>
      {error && (
        <div
          aria-live="polite"
          style={{ color: "red", marginBottom: 8 }}
        >
          {error}
        </div>
      )}

      <div
        ref={containerRef}
        role="tree"
        tabIndex={0}
        style={containerStyle}
      >
        {flatNodes.map(({ id, depth }) => {
          const node = nodes[id];
          if (!node) return null;

          return (
            <div
              key={id}
              role="treeitem"
              aria-level={depth + 1}
              aria-expanded={
                node.hasChildren
                  ? expanded.has(id)
                  : undefined
              }
              style={{
                paddingLeft: depth * 20,
                height: ROW_HEIGHT,
                display: "flex",
                alignItems: "center",
              }}
            >
              {node.hasChildren && (
                <button
                  aria-label="Toggle"
                  onClick={() => toggleExpand(id)}
                >
                  {expanded.has(id) ? "▼" : "▶"}
                </button>
              )}

              {loading.has(id) ? (
                <span style={{ marginLeft: 8 }}>
                  Loading...
                </span>
              ) : (
                <span style={{ marginLeft: 8 }}>
                  {node.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
