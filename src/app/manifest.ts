import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Notebook — Lessons and notes", short_name: "Notebook", start_url: "/docs",
    id: "/docs", scope: "/", display: "standalone",
    description: "Browse classroom lessons, examples and personal notes by subject.",
    categories: ["education"], lang: "en",
    theme_color: "#603090", background_color: "#fcfafd",
    shortcuts: [{ name: "Browse lessons", url: "/lessons" }],
    icons: [192, 512].map(size => ({ src: `/notebook-${size}.png`, sizes: `${size}x${size}`, type: "image/png" })),
  };
}
