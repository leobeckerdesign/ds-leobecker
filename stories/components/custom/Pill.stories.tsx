import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pill } from "../../../src/components/pill";

const meta: Meta<typeof Pill> = {
  title: "Components/Custom/Pill",
  component: Pill,
  tags: ["autodocs"],
  argTypes: {
    active: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "ACTIVE",
    active: false,
  },
};

export default meta;
type Story = StoryObj<typeof Pill>;

export const Default: Story = {};

export const Active: Story = { args: { active: true, children: "ACTIVE" } };

export const Group: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Pill active>ALL</Pill>
      <Pill>DRAFT</Pill>
      <Pill>PUBLISHED</Pill>
      <Pill>ARCHIVED</Pill>
    </div>
  ),
};

export const Filters: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Pill>NEXT.JS</Pill>
      <Pill>REACT</Pill>
      <Pill active>TAILWIND</Pill>
      <Pill>TYPESCRIPT</Pill>
      <Pill active>SHADCN</Pill>
    </div>
  ),
};
