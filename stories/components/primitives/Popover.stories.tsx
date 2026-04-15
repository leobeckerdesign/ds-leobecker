import type { Meta, StoryObj } from "@storybook/react-vite";
import { Popover, PopoverContent, PopoverTrigger } from "../../../src/ui/popover";
import { Button } from "../../../src/ui/button";

const meta: Meta<typeof Popover> = {
  title: "Components/Primitives/Popover",
  component: Popover,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Abrir popover</Button>
      </PopoverTrigger>
      <PopoverContent style={{ width: 280 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--foreground-muted)" }}>
          DETAILS
        </div>
        <p style={{ marginTop: 8, fontSize: 14 }}>
          Conteúdo flutuante sobre o gatilho. Usado pra menus contextuais, pickers, previews.
        </p>
      </PopoverContent>
    </Popover>
  ),
};
