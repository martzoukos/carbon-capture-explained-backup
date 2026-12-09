import Link from "next/link";
import { formatDate, getTag, type Post } from "@/lib/content";

export default function PostCard({ post }: { post: Post }) {
  const tag = post.tags[0] ? getTag(post.tags[0]) : undefined;
  return (
    <article className="card">
      <Link href={`/${post.slug}/`} className="card-link">
        {post.featureImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.featureImage} alt={post.featureImageAlt ?? ""} className="card-image" loading="lazy" />
        ) : (
          <div className="card-image card-image--empty" />
        )}
        <div className="card-body">
          {tag ? <span className="eyebrow">{tag.name}</span> : null}
          <h2 className="card-title">{post.title}</h2>
          {post.excerpt ? <p className="card-excerpt">{post.excerpt}</p> : null}
          <time className="meta">{formatDate(post.publishedAt)}</time>
        </div>
      </Link>
    </article>
  );
}
