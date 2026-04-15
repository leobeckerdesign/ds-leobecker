import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../../src/ui/card";
import { Button } from "../../../src/ui/button";

const meta: Meta<typeof Card> = {
  title: "Components/Primitives/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>Release v0.2.0</CardTitle>
        <CardDescription>Storybook vitrine + light mode support.</CardDescription>
      </CardHeader>
      <CardContent>
        <p style={{ fontSize: 14, color: "var(--foreground-muted)" }}>
          Publicado em 2026-04-15. 61 componentes documentados, 6 foundations MDX, deploy automatizado via Changesets.
        </p>
      </CardContent>
      <CardFooter style={{ gap: 8 }}>
        <Button>Ver docs</Button>
        <Button variant="outline">CHANGELOG</Button>
      </CardFooter>
    </Card>
  ),
};
