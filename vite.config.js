import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/marijanovic-gradnja/" : "/",
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        fasade: resolve(__dirname, "fasade.html"),
        usluge: resolve(__dirname, "usluge.html"),
        radovi: resolve(__dirname, "radovi.html"),
        kontakt: resolve(__dirname, "kontakt.html"),
        privatnost: resolve(__dirname, "privatnost.html")
      }
    }
  }
});
