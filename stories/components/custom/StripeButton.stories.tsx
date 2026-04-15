import type { Meta, StoryObj } from "@storybook/react-vite";
import { StripeButton } from "../../../src/components/stripe-button";

const meta: Meta<typeof StripeButton> = {
  title: "Components/Custom/StripeButton",
  component: StripeButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "accent", "secondary", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Ver mais",
    variant: "primary",
    size: "default",
  },
};

export default meta;
type Story = StoryObj<typeof StripeButton>;

export const Default: Story = {};

export const Accent: Story = {
  args: { variant: "accent", children: "Deploy now" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Cancel" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Dismiss" },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <StripeButton size="sm">Small</StripeButton>
      <StripeButton size="default">Default</StripeButton>
      <StripeButton size="lg">Large</StripeButton>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <StripeButton variant="primary">Primary</StripeButton>
      <StripeButton variant="accent">Accent</StripeButton>
      <StripeButton variant="secondary">Secondary</StripeButton>
      <StripeButton variant="ghost">Ghost</StripeButton>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};
