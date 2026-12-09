import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: false,
  turbopack: {
    root: projectRoot,
  },
  images: {
    // 90: capturas del sistema en HD (Next 16 solo acepta calidades listadas).
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "s3.amazonaws.com" },
      { protocol: "https", hostname: "png.pngtree.com" },
      { protocol: "https", hostname: "img.freepik.com" },
      { protocol: "https", hostname: "static.vecteezy.com" },
      { protocol: "https", hostname: "scontent.faqp1-1.fna.fbcdn.net" },
      { protocol: "https", hostname: "gestion.pe" },
      { protocol: "https", hostname: "mujeresejecutivas.pe" },
      { protocol: "https", hostname: "play-lh.googleusercontent.com" },
    ],
  },
  output: "standalone",
  // /planes era una tabla vieja con precios de 2025; los planes viven en la portada.
  async redirects() {
    return [
      { source: "/planes", destination: "/#planes", permanent: true },
      // Cotizador viejo: planes que ya no existen y ticketera, que no se ofrece.
      { source: "/cotizar", destination: "/#planes", permanent: true },
    ];
  },
};

export default nextConfig;
