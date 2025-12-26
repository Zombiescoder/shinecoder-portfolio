import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
import { fileURLToPath, URL } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

// Base path for assets - use '/portfolio/' for production subdirectory deployment
// For development, leave empty or set to '/' in .env file
export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/portfolio/",
  plugins: [tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "@common": resolve(__dirname, "./src/common"),
      "@templates": resolve(__dirname, "./src/templates"),
      "@styles": resolve(__dirname, "./src/common/styles"),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      output: {
        // Ensure relative paths for assets work correctly in subfolder
        assetFileNames: "[name]-[hash][extname]",
        chunkFileNames: "[name]-[hash].js",
        entryFileNames: "[name]-[hash].js",
      },
    },
  },
});
