import { defineConfig, loadEnv } from "vite";
import {
  businessSchema,
  canonical,
  seoDescription,
  seoTitle,
  socialImage,
  socialImageCaption,
} from "./src/data/seo.ts";

export default defineConfig(({ command, mode, isSsrBuild }) => ({
  build: { copyPublicDir: !isSsrBuild },
  plugins: [
    {
      name: "venue-metadata",
      transformIndexHtml(html) {
        const blocked =
          command === "serve" ||
          loadEnv(mode, ".", "VERCEL_").VERCEL_ENV === "preview";
        return {
          html: html.replace("%CANTINHO_TITLE%", seoTitle),
          tags: [
            {
              tag: "meta",
              attrs: {
                name: "robots",
                content: blocked ? "noindex" : "max-image-preview:large",
              },
              injectTo: "head",
            },
            {
              tag: "meta",
              attrs: { name: "description", content: seoDescription },
            },
            { tag: "link", attrs: { rel: "canonical", href: canonical } },
            ...Object.entries({
              "og:title": seoTitle,
              "og:description": seoDescription,
              "og:url": canonical,
              "og:locale": "pt_BR",
              "og:image": socialImage,
              "og:image:alt": socialImageCaption,
              "og:type": "website",
            }).map(([property, content]) => ({
              tag: "meta",
              attrs: { property, content },
            })),
            {
              tag: "meta",
              attrs: { name: "twitter:card", content: "summary_large_image" },
            },
            {
              tag: "script",
              attrs: { type: "application/ld+json" },
              children: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
              injectTo: "head",
            },
          ].map((tag) => ({ ...tag, injectTo: "head" as const })),
        };
      },
    },
  ],
}));
