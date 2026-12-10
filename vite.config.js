import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const page = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react(), vue(), tailwindcss()],
  build: {
    rollupOptions: {
      // The portfolio + each demo project is its own page.
      // Live demos are served at /projects/<name>/
      input: {
        main: page("./index.html"),
        booking: page("./projects/barbershop-booking/index.html"),
        budget: page("./projects/budget-tracker/index.html"),
        weather: page("./projects/weather-app/index.html"),
        store: page("./projects/gadget-store/index.html"),
        admin: page("./projects/admin-dashboard/index.html"),
        taskboard: page("./projects/vue-taskboard/index.html"),
        cafe: page("./projects/driftwood-cafe/index.html"),
        invoice: page("./projects/invoice-generator/index.html"),
      },
    },
  },
});
