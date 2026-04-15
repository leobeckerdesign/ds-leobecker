import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../src/ui/dropdown-menu";
import { Button } from "../../../src/ui/button";

const meta: Meta<typeof DropdownMenu> = {
  title: "Components/Primitives/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DropdownMenu>;

export const Default: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Projetos</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>NYOS</DropdownMenuItem>
        <DropdownMenuItem>MiaGui Vision</DropdownMenuItem>
        <DropdownMenuItem>Aurora</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Novo projeto</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
