import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 4500,
    strictPort: false,
  },
  preview: {
    host: "0.0.0.0",
    port: 4500,
    // Mengizinkan akses dari domain kustom
    allowedHosts: [
      "vendors.mpurwadi.site",
      "localhost",
      "127.0.0.1"
    ]
  },
  // Catatan: Untuk mengakses aplikasi dari domain https://vendors.mpurwadi.site,
  // diperlukan konfigurasi reverse proxy (seperti Nginx) dan sertifikat SSL
  // yang mengarahkan permintaan dari domain tersebut ke server ini
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
