import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { formatPostDate, getPosts } from "@/data/posts";
import { blogDescription, CONTACT_EMAIL, SITE_URL, STUDIO_NAME } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: "Blog — Nodewise Blog" },
  description: blogDescription,
  alternates: { canonical: "/blog" },
  keywords: [
    "Nodewise blog",
    "hardware studio",
    "custom hardware",
    "PCB design",
    "engineering workflow",
  ],
  openGraph: {
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  const entries = getPosts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Nodewise Blog",
    description: blogDescription,
    url: `${SITE_URL}/blog`,
    publisher: {
      "@type": "Organization",
      name: STUDIO_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
    blogPost: entries.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
    })),
  };

  return (
    <main id="content" tabIndex={-1}>
      <section className="page-block" aria-labelledby="blog-heading">
        <div className="shell">
          <h1 id="blog-heading">Blog</h1>
          <p className="page-note">
            Studio notes on engineering hardware for manufacture. Further notes are
            published when the work can be described in public.
          </p>
          <div className="post-list">
            {entries.map((post) => (
              <article className="post-line" key={post.slug}>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.dek}</p>
              </article>
            ))}
          </div>
          <p className="essay-close">
            Nodewise engineers custom hardware so a manufacturer can build the
            next unit the same way.
          </p>
          <p className="essay-links">
            <Link className="text-link" href="/practice">
              View the practice
            </Link>
            <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
              Contact the studio
            </a>
          </p>
        </div>
      </section>
      <SiteFooter />
      <JsonLd data={jsonLd} />
    </main>
  );
}
