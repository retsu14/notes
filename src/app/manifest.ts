import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Notebook — Lessons and notes", short_name: "Notebook", start_url: "/docs",
    display: "browser", theme_color: "#603090", background_color: "#fbf9fc",
    icons: [192, 512].map(size => ({ src: `/notebook-${size}.png`, sizes: `${size}x${size}`, type: "image/png" })),
  };
}
