import react from "@vitejs/plugin-react";
import { defineConfig, transformWithEsbuild } from "vite";
import vitePluginSvgr from "vite-plugin-svgr";

// `vite-tsconfig-paths` is a dev-time helper. Some PaaS/build environments
// (or production-focused npm installs) may omit devDependencies, which would
// cause a hard crash when importing the package. Require it at runtime and
// only register the plugin when available so the build is resilient.
let tsconfigPaths: any;
try {
  // require() here so the module load only fails at runtime where we can handle it
  // and not at module-evaluation time which would abort the whole config load.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require("vite-tsconfig-paths");
  tsconfigPaths = (mod && (mod.default || mod)) as any;
} catch (e) {
  // plugin not available — we'll skip it. This is intentional for some build environments.
  tsconfigPaths = undefined;
}

export default defineConfig({
  define: {
    BUILD_DATE: JSON.stringify(Date.now()),
  },
  plugins: [
    react(),
    vitePluginSvgr(),
    {
      name: "load+transform-js-files-as-jsx",
      async transform(code, id) {
        if (!id.match(/src\/.*\.js$/)) {
          return null;
        }

        // Use the exposed transform from vite, instead of directly
        // transforming with esbuild
        return transformWithEsbuild(code, id, {
          loader: "jsx",
          jsx: "automatic", // 👈 this is important
        });
      },
    },
    // register vite-tsconfig-paths only when present
    ...(tsconfigPaths ? [tsconfigPaths()] : []),
  ],
  server: {
    port: 3000,
    host: true,
  },
  resolve: {
    alias: {
      "@/": "/src/",
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
});
