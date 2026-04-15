import type { Preview } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import "./preview.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    backgrounds: { disable: true },
    layout: "centered",
    docs: {
      toc: true,
    },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Foundations",
          ["Colors", "Typography", "Radius", "Shadow", "Motion", "Principles"],
          "Components",
          ["Custom", "Primitives"],
          "Patterns",
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        dark: "dark",
        light: "light",
      },
      defaultTheme: "dark",
      parentSelector: "html",
    }),
  ],
};

export default preview;
