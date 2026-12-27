import { defineConfig } from "vite";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/marijanovic-gradnja/" : "/",
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, "index.html"),
        fasade: resolve(root, "fasade.html"),
        usluge: resolve(root, "usluge.html"),
        radovi: resolve(root, "radovi.html"),
        kontakt: resolve(root, "kontakt.html"),
        privatnost: resolve(root, "privatnost.html")
      }
    }
  }
});
