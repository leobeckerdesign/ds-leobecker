import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertDescription, AlertTitle } from "../../../src/ui/alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Primitives/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["default", "destructive"] },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  render: () => (
    <Alert style={{ maxWidth: 480 }}>
      <AlertTitle>Release shipped</AlertTitle>
      <AlertDescription>
        ds-leobecker@0.2.0 publicado. Storybook live em leobeckerdesign.github.io/ds-leobecker.
      </AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" style={{ maxWidth: 480 }}>
      <AlertTitle>Build falhou</AlertTitle>
      <AlertDescription>
        Erro de tipagem em src/ui/form.tsx — verifique os imports.
      </AlertDescription>
    </Alert>
  ),
};
