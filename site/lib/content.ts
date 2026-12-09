import data from "@/content/content.json";

export type Post = {
  slug: string;
  type: "post" | "page";
  title: string;
  html: string;
  excerpt: string;
  featureImage: string | null;
  featureImageAlt: string | null;
  featureImageCaption: string | null;
  publishedAt: string;
  updatedAt: string;
  featured: boolean;
  tags: string[];
  metaTitle: string | null;
  metaDescription: string | null;
};

export type Tag = {
  slug: string;
  name: string;
  description: string | null;
  featureImage: string | null;
};

// Where images live. Until the media files are copied into /public, they are
// served from the old Ghost site. Set NEXT_PUBLIC_MEDIA_BASE="" once they are local.
const MEDIA_BASE =
  process.env.NEXT_PUBLIC_MEDIA_BASE ?? "https://carbon-capture-explained.ghost.io";

export function fixUrls(input: string): string;
export function fixUrls(input: string | null): string | null;
export function fixUrls(input: string | null): string | null {
  if (!input) return input;
  return input
    .replaceAll("__GHOST_URL__/content/", `${MEDIA_BASE}/content/`)
    .replaceAll("__GHOST_URL__", "");
}

const posts = (data.posts as unknown as Post[]).map((p) => ({
  ...p,
  html: fixUrls(p.html),
  featureImage: fixUrls(p.featureImage),
}));

export const site = {
  ...data.site,
  logo: fixUrls(data.site.logo),
  icon: fixUrls(data.site.icon),
  coverImage: fixUrls(data.site.coverImage),
};

export const tags = data.tags as unknown as Tag[];

export const getPosts = () => posts.filter((p) => p.type === "post");
export const getAll = () => posts;
export const getBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const getTag = (slug: string) => tags.find((t) => t.slug === slug);
export const getPostsByTag = (slug: string) =>
  getPosts().filter((p) => p.tags.includes(slug));

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
