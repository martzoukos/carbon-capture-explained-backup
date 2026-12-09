import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAll, getBySlug, getTag, site } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAll().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.featureImage ? [post.featureImage] : undefined,
      type: "article",
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBySlug(slug);
  if (!post) notFound();
  const isPost = post.type === "post";

  return (
    <article className="post">
      <header className="post-header container narrow">
        {isPost && post.tags.length ? (
          <div className="post-tags">
            {post.tags.map((t) => (
              <Link key={t} href={`/tag/${t}/`} className="eyebrow">
                {getTag(t)?.name ?? t}
              </Link>
            ))}
          </div>
        ) : null}
        <h1 className="post-title">{post.title}</h1>
        {isPost && post.customExcerpt ? <p className="post-excerpt">{post.excerpt}</p> : null}
        {isPost ? (
          <p className="meta">
            {site.author.name} · {formatDate(post.publishedAt)}
          </p>
        ) : null}
      </header>
      {post.featureImage ? (
        <figure className="post-feature container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.featureImage} alt={post.featureImageAlt ?? ""} />
          {post.featureImageCaption ? (
            <figcaption dangerouslySetInnerHTML={{ __html: post.featureImageCaption }} />
          ) : null}
        </figure>
      ) : null}
      <div className="post-content container narrow" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
