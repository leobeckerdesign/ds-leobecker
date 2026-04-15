import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../src/ui/form";
import { Input } from "../../../src/ui/input";
import { Button } from "../../../src/ui/button";

const meta: Meta = {
  title: "Components/Primitives/Form",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

function ExampleForm() {
  const form = useForm<{ email: string }>({ defaultValues: { email: "" } });
  const onSubmit = (data: { email: string }) => console.log(data);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} style={{ display: "grid", gap: 16, width: 360 }}>
        <FormField
          control={form.control}
          name="email"
          rules={{ required: "Email é obrigatório" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="leo@leobecker.com" {...field} />
              </FormControl>
              <FormDescription>Usado para notificações de release.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Enviar</Button>
      </form>
    </Form>
  );
}

export const Default: Story = {
  render: () => <ExampleForm />,
};
