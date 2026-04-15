import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../../../src/ui/label";

const meta: Meta<typeof Label> = {
  title: "Components/Primitives/Label",
  component: Label,
  tags: ["autodocs"],
  args: { children: "Email address" },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {};
