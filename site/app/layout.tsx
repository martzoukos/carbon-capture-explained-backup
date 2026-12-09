import type { Metadata } from "next";
import Link from "next/link";
import { Lora, Mulish } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish", display: "swap" });

export const metadata: Metadata = {
  title: { default: site.title, template: `%s — ${site.title}` },
  description: site.description,
  icons: site.icon ? { icon: site.icon } : undefined,
  openGraph: {
    title: site.title,
    description: site.description,
    images: site.coverImage ? [site.coverImage] : undefined,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${mulish.variable}`}
      style={{ ["--accent" as string]: site.accentColor } as React.CSSProperties}
    >
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              {site.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.logo} alt={site.title} className="brand-logo" />
              ) : (
                <span>{site.title}</span>
              )}
            </Link>
            <nav className="nav">
              {site.navigation.map((n) => (
                <Link key={n.url} href={n.url}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <nav className="nav">
              {site.secondaryNavigation.map((n) => (
                <Link key={n.url} href={n.url}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <p>
              © {new Date().getFullYear()} {site.title}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
