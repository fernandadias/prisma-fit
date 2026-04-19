import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prisma Fit",
    short_name: "Prisma Fit",
    description:
      "Consultoria online de musculação e fisiculturismo — treino, nutrição e mente em uma só plataforma.",
    start_url: "/mockup/aluno",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0b0d",
    theme_color: "#ccff00",
    lang: "pt-BR",
    categories: ["health", "fitness", "lifestyle"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
