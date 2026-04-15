import type { Meta, StoryObj } from "@storybook/react-vite";
import { AccentDot } from "../../../src/components/accent-dot";

const meta: Meta<typeof AccentDot> = {
  title: "Components/Custom/AccentDot",
  component: AccentDot,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof AccentDot>;

export const Default: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <AccentDot />
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        LIVE
      </span>
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <AccentDot />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          PROCESSING · 3 NODES
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <AccentDot />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          STREAMING · 48 KB/S
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <AccentDot />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          LIVE · 2,341 VIEWERS
        </span>
      </div>
    </div>
  ),
};
