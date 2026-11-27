
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],

  build: {
    rollupOptions: {
      output: {
        ...(isSsrBuild
            ? {}
            : {
              manualChunks(id: string) {
                if (id.indexOf("node_modules") !== -1) {
                  if (
                      id.indexOf("react") !== -1 ||
                      id.indexOf("react-dom") !== -1
                  ) {
                    return "vendor";
                  }

                  return "dependencies";
                }
              },
            }),
      },
    },
  },
}));
