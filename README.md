# Hierarchical Combobox

A production-ready hierarchical tree/combobox component built with React + TypeScript.

Live Demo:
https://hierarchical-combobox-blush.vercel.app

---

## Features

- Hierarchical tree structure
- Expand / collapse nodes
- Lazy loading (async children)
- Loading state handling
- Error handling
- Accessible (ARIA tree roles)
- High contrast mode
- Unit tested with Vitest
- Component isolation using Storybook
- TypeScript support

---

## Tech Stack

- React
- TypeScript
- Vite
- Storybook
- Vitest
- Testing Library
- Vercel (deployment)

---

## Installation

Clone the repository:

```bash
git clone https://github.com/navneetchinchole04/hierarchical-combobox.git
cd hierarchical-combobox
npm install
```

Run development server:

npm run dev

Run Storybook:

npm run storybook


Run tests:

npx vitest

---

Architecture

The component uses:

- nodes map for O(1) lookup

- childrenMap for tree relationships

- Lazy loading via async API simulation

- Flattened tree rendering

- ARIA tree accessibility roles

- Controlled expand state

---

Accessibility

Implements:

- role="tree"

- role="treeitem"

- aria-expanded

- Keyboard interaction support

- High contrast mode

---

Testing

Tested using:

- Vitest

- @testing-library/react

- @testing-library/user-event

Covered scenarios:

- Renders root nodes

- Expands nodes

- Shows loading state

- Correct ARIA roles

---

Deployment

Deployed using Vercel.

Production URL:
https://hierarchical-combobox-blush.vercel.app

---

Author

Navneet Chinchole
GitHub: https://github.com/navneetchinchole04


---

# 🚀 After Adding

Run:

```bash
git add .
git commit -m "docs: add professional README"
git push

