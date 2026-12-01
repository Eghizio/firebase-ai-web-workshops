import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  input: {
    main: resolve(import.meta.dirname, "index.html"),
    landing: resolve(import.meta.dirname, "src/pages/_landing/index.html"),
    auth: resolve(import.meta.dirname, "src/pages/0-auth/index.html"),
    aiLogic: resolve(import.meta.dirname, "src/pages/1-ai-logic/index.html"),
    firestore: resolve(import.meta.dirname, "src/pages/2-firestore/index.html"),
    app: resolve(import.meta.dirname, "src/pages/3-app/index.html"),
  },
});
