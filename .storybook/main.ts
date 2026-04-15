import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(ts|tsx)",
  ],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
    "@storybook/addon-designs",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
  core: {
    disableTelemetry: true,
  },
  async viteFinal(config) {
    const mdxShimPath = require.resolve("@storybook/addon-docs/mdx-react-shim");
    const mdxShimUrl = pathToFileURL(mdxShimPath).href;

    return mergeConfig(config, {
      resolve: {
        alias: [
          {
            find: mdxShimUrl,
            replacement: mdxShimPath,
          },
        ],
      },
    });
  },
};

export default config;
