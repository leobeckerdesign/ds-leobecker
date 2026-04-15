import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../src/ui/tooltip";
import { Button } from "../../../src/ui/button";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Primitives/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Dica rápida</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
