import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const resolve = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve("./src"),
      // Next dışındaki test ortamında "server-only" boş modüle yönlenir.
      "server-only": resolve("./node_modules/server-only/empty.js"),
    },
  },
});
