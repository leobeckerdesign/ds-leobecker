import type { Meta, StoryObj } from "@storybook/react-vite";
import { BackgroundPattern } from "../../../src/components/background-pattern";

const meta: Meta<typeof BackgroundPattern> = {
  title: "Components/Custom/BackgroundPattern",
  component: BackgroundPattern,
  tags: ["autodocs"],
  argTypes: {
    pattern: {
      control: "select",
      options: ["diagonal", "grid", "lines"],
    },
  },
  args: { pattern: "diagonal" },
};

export default meta;
type Story = StoryObj<typeof BackgroundPattern>;

const Container = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: "relative", width: 320, height: 180, background: "var(--background-secondary)", overflow: "hidden", border: "1px solid var(--border)" }}>
    {children}
    <div style={{ position: "relative", padding: 24, fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--foreground-strong)" }}>
      CONTEÚDO SOBRE TEXTURA
    </div>
  </div>
);

export const Diagonal: Story = {
  render: () => (
    <Container>
      <BackgroundPattern pattern="diagonal" />
    </Container>
  ),
};

export const Grid: Story = {
  render: () => (
    <Container>
      <BackgroundPattern pattern="grid" />
    </Container>
  ),
};

export const Lines: Story = {
  render: () => (
    <Container>
      <BackgroundPattern pattern="lines" />
    </Container>
  ),
};

export const AllPatterns: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
      <Container><BackgroundPattern pattern="diagonal" /></Container>
      <Container><BackgroundPattern pattern="grid" /></Container>
      <Container><BackgroundPattern pattern="lines" /></Container>
    </div>
  ),
};
