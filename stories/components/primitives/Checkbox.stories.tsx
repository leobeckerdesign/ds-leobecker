import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "../../../src/ui/checkbox";
import { Label } from "../../../src/ui/label";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Primitives/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Checkbox id="terms" />
      <Label htmlFor="terms">Aceito os termos</Label>
    </div>
  ),
};

export const Checked: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Checkbox id="checked" defaultChecked />
      <Label htmlFor="checked">Pré-marcado</Label>
    </div>
  ),
};
