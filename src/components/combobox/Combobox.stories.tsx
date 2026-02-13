import type { Meta, StoryObj } from "@storybook/react";
import { Combobox } from "./Combobox";

const meta: Meta<typeof Combobox> = {
  title: "Components/HierarchicalCombobox",
  component: Combobox,
};

export default meta;

type Story = StoryObj<typeof Combobox>;

export const Default: Story = {};

export const ManyNodes: Story = {};

export const LoadingState: Story = {
  parameters: {
    docs: {
      description: {
        story: "Simulates async loading of children",
      },
    },
  },
};

export const ErrorState: Story = {
  parameters: {
    docs: {
      description: {
        story: "Simulates async error state",
      },
    },
  },
};

export const KeyboardNavigation: Story = {
  parameters: {
    docs: {
      description: {
        story: "Test keyboard navigation with arrow keys and space",
      },
    },
  },
};
