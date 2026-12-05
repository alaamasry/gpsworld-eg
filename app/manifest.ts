import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "GPS WORLD EGYPT",
    short_name: "GPS WORLD",
    description: "أجهزة GPS وتتبع السيارات والمركبات في مصر",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#0f172a",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/gps-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/gps-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
