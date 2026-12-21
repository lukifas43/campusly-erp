import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { listener, sqlite } from "./server/local";
export default defineConfig({
  build: { outDir: "dist/client" },
  plugins: [
    tailwind(),
    {
      name: "campus-api",
      configureServer(server) {
        server.middlewares.use(listener(sqlite("demo.sqlite"), true));
      },
    },
  ],
});
