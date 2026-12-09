import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/footer";
import { PageFrame } from "@/components/site-sidebar";
import { PostArticle } from "@/components/post-article";
import { getPost, getPosts } from "@/data/posts";
import { STUDIO_NAME } from "@/data/site";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: path,
      publishedTime: post.date,
      modifiedTime: post.date,
      siteName: "Nodewise Blog",
      authors: [STUDIO_NAME],
    },
    twitter: {
      card: "summary",
      title: `${post.title} | Nodewise Blog`,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="content" tabIndex={-1}>
      <PageFrame>
        <PostArticle post={post} />
      </PageFrame>
      <SiteFooter />
    </main>
  );
}
