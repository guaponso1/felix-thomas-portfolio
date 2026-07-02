import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve the Tailwind config relative to this file, not the process cwd —
// keeps the build working when Vite is launched from another directory.
const root = dirname(fileURLToPath(import.meta.url));

export default {
  plugins: {
    tailwindcss: { config: join(root, "tailwind.config.js") },
    autoprefixer: {},
  },
};
