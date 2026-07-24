import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Portafolio-pedroV1/", // Asegúrate de que esta línea esté presente y correcta
});
