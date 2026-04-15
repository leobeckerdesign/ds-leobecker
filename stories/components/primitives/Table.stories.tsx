import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../src/ui/table";

const meta: Meta<typeof Table> = {
  title: "Components/Primitives/Table",
  component: Table,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Table>;

const rows = [
  { id: "NYOS-001", project: "NYOS", status: "LIVE", version: "2.4.1" },
  { id: "MIA-001", project: "MiaGui Vision", status: "BUILDING", version: "1.0.0-rc.2" },
  { id: "AUR-001", project: "Aurora", status: "MAINTENANCE", version: "3.1.0" },
  { id: "ZEV-001", project: "ZevenOS", status: "LIVE", version: "1.2.0" },
];

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>Projetos ativos · abril 2026</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Projeto</TableHead>
          <TableHead>Status</TableHead>
          <TableHead style={{ textAlign: "right" }}>Versão</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell style={{ fontFamily: "var(--font-mono)" }}>{r.id}</TableCell>
            <TableCell>{r.project}</TableCell>
            <TableCell>{r.status}</TableCell>
            <TableCell style={{ textAlign: "right", fontFamily: "var(--font-mono)" }}>{r.version}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};
