import Link from "next/link";
import PostCard from "@/components/PostCard";
import { formatDate, getPosts, site } from "@/lib/content";

export default function Home() {
  const posts = getPosts();
  const featured = posts.filter((p) => p.featured);

  return (
    <>
      <section className="cover">
        {site.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="cover-image" src={site.coverImage} alt="" />
        ) : null}
        <div className="cover-content container">
          <h1 className="cover-title">{site.title}</h1>
          <p className="cover-description">{site.description}</p>
        </div>
      </section>

      {featured.length ? (
        <section className="container section">
          <h2 className="feed-header-title">Read these first</h2>
          <div className="grid">
            {featured.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="container section">
        <h2 className="feed-header-title">All Articles</h2>
        <div className="post-feed">
          {posts.map((p) => (
            <Link key={p.slug} href={`/${p.slug}/`} className="feed">
              {p.featureImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.featureImage} alt="" className="feed-image" loading="lazy" />
              ) : (
                <div className="feed-image feed-image--empty" />
              )}
              <div className="feed-body">
                <h3 className="feed-title">{p.title}</h3>
                {p.excerpt ? <p className="feed-excerpt">{p.excerpt}</p> : null}
                <time className="meta">{formatDate(p.publishedAt)}</time>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
