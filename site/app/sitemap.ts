import type { MetadataRoute } from "next";
import { getAll, tags } from "@/lib/content";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://carbon-capture-explained.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/` },
    ...getAll().map((p) => ({ url: `${BASE}/${p.slug}/`, lastModified: p.updatedAt })),
    ...tags.map((t) => ({ url: `${BASE}/tag/${t.slug}/` })),
  ];
}
