import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../src/ui/select";

const meta: Meta<typeof Select> = {
  title: "Components/Primitives/Select",
  component: Select,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger style={{ width: 240 }}>
        <SelectValue placeholder="Selecione um projeto" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="nyos">NYOS</SelectItem>
        <SelectItem value="miagui">MiaGui Vision</SelectItem>
        <SelectItem value="aurora">Aurora</SelectItem>
        <SelectItem value="zeven">ZevenOS</SelectItem>
      </SelectContent>
    </Select>
  ),
};
