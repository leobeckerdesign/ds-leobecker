import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../src/ui/tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Primitives/Tabs",
  component: Tabs,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" style={{ width: 480 }}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="releases">Releases</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Dashboard + métricas em tempo real.</TabsContent>
      <TabsContent value="releases">Histórico de releases via Changesets.</TabsContent>
      <TabsContent value="settings">Configurações de tema, Figma sync, CI.</TabsContent>
    </Tabs>
  ),
};
