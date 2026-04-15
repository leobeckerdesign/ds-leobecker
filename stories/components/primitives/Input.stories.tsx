import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../../../src/ui/input";
import { Label } from "../../../src/ui/label";

const meta: Meta<typeof Input> = {
  title: "Components/Primitives/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "Digite aqui..." },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithLabel: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8, width: 320 }}>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="leo@leobecker.com" />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true, placeholder: "Disabled" } };

export const Types: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, width: 320 }}>
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="Number" />
    </div>
  ),
};
