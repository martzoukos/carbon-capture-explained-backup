import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getPostsByTag, getTag, tags } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return tags.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = getTag(slug);
  return tag ? { title: tag.name, description: tag.description ?? undefined } : {};
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const tag = getTag(slug);
  if (!tag) notFound();
  const posts = getPostsByTag(slug);
  return (
    <>
      <header className="container tag-header">
        <h1>{tag.name}</h1>
        {tag.description ? <p>{tag.description}</p> : null}
      </header>
      <section className="container grid">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </section>
    </>
  );
}
