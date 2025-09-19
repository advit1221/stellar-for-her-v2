import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    host: true,           // allow network access
    port: 8080,           // specify port
    strictPort: true,     // fail if port is already in use
    allowedHosts: "all",  // allow all hosts including ngrok
  },
  preview: {
    port: 8080,
  },
  optimizeDeps: {
    include: ["react", "react-dom"],
  },
});
