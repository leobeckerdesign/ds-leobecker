import type { Meta, StoryObj } from "@storybook/react-vite";
import { BadgeDot } from "../../../src/components/badge-dot";

const meta: Meta<typeof BadgeDot> = {
  title: "Components/Custom/BadgeDot",
  component: BadgeDot,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "error", "warning", "info", "muted"],
    },
    label: { control: "text" },
  },
  args: {
    label: "LIVE",
    variant: "default",
  },
};

export default meta;
type Story = StoryObj<typeof BadgeDot>;

export const Default: Story = {};

export const Success: Story = { args: { variant: "success", label: "DEPLOYED" } };
export const Error: Story = { args: { variant: "error", label: "FAILED" } };
export const Warning: Story = { args: { variant: "warning", label: "DEGRADED" } };
export const Info: Story = { args: { variant: "info", label: "INFO" } };
export const Muted: Story = { args: { variant: "muted", label: "IDLE" } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      <BadgeDot label="LIVE" variant="default" />
      <BadgeDot label="DEPLOYED" variant="success" />
      <BadgeDot label="FAILED" variant="error" />
      <BadgeDot label="DEGRADED" variant="warning" />
      <BadgeDot label="INFO" variant="info" />
      <BadgeDot label="IDLE" variant="muted" />
    </div>
  ),
};
