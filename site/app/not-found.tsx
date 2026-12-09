import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container narrow tag-header">
      <h1>Page not found</h1>
      <p>
        <Link href="/">Back to all articles</Link>
      </p>
    </section>
  );
}
