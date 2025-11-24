import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === "serve";

  return {
    plugins: [react()],
    root: isDev ? "src/popup" : ".",
    build: {
      rollupOptions: {
        input: isDev
          ? resolve(process.cwd(), "src/popup/index.html")
          : {
              // React popup entry point only
              popup: resolve(process.cwd(), "src/popup/popup.tsx"),
            },
        output: {
          // Ensure proper naming for Chrome Extension
          entryFileNames: (chunkInfo) => {
            if (chunkInfo.name === "popup") {
              return "assets/popup.js";
            }
            return "assets/[name]-[hash].js";
          },
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash].[ext]",
        },
      },
      // Generate manifest for extension
      outDir: "dist",
      // Ensure compatibility with Chrome Extension environment
      target: "es2022",
      minify: "esbuild",
    },
    // Development server configuration
    server: {
      port: 5173,
      strictPort: true,
    },
    // Resolve configuration for better compatibility
    resolve: {
      alias: {
        "@": resolve(process.cwd(), "src"),
      },
    },
  };
});
