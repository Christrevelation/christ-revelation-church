import type { MetadataRoute } from "next";
import { siteConfig } from "@/seo.config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0c0c0c",
    theme_color: "#0c0c0c",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      // TODO(seo): add 192x192 and 512x512 PNG icons in public/ for full PWA & Apple touch icon support
    ],
  };
}
