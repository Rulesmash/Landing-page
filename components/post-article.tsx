import Link from "next/link";
import { CONTACT_EMAIL, SITE_URL, STUDIO_NAME } from "@/data/site";
import { formatPostDate, postUrl, type Post } from "@/data/posts";
import { stages } from "@/data/content";
import { StageIcon } from "./stage-icon";
import { JsonLd } from "./json-ld";

export function PostArticle({ post }: { post: Post }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: postUrl(post.slug),
    url: postUrl(post.slug),
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: STUDIO_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
    publisher: {
      "@type": "Organization",
      name: STUDIO_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
  };

  return (
    <article className="page-block" aria-labelledby="post-heading">
      <div className="shell">
        <Link className="text-link is-crumb" href="/blog">
          Blog
        </Link>
        <time className="post-date" dateTime={post.date}>
          {formatPostDate(post.date)}
        </time>
        <h1 id="post-heading">{post.title}</h1>
        <p className="page-note">{post.dek}</p>
        <p className="essay-lead">{post.lead}</p>
        {post.useStages ? <WorkflowBody /> : null}
        {post.sections?.length ? (
          <div className="essay">
            {post.sections.map((section) => (
              <section
                className="essay-stage"
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
              >
                <h2 id={`${section.id}-heading`}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        ) : null}
        <p className="essay-close">{post.close}</p>
        <p className="essay-links">
          <Link className="text-link" href={post.cta.href}>
            {post.cta.label}
          </Link>
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
            Contact the studio
          </a>
        </p>
      </div>
      <JsonLd data={jsonLd} />
    </article>
  );
}

function WorkflowBody() {
  return (
    <>
      <nav className="essay-nav" aria-label="In this article">
        <ol>
          {stages.map((stage) => (
            <li key={stage.sheet}>
              <a href={`#stage-${stage.sheet}`}>
                <span className="step-icon">
                  <StageIcon sheet={stage.sheet} />
                </span>
                <span className="step-num">{stage.sheet}</span>
                {stage.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="essay">
        {stages.map((stage) => (
          <section
            className="essay-stage"
            key={stage.sheet}
            id={`stage-${stage.sheet}`}
            aria-labelledby={`stage-heading-${stage.sheet}`}
          >
            <h2 id={`stage-heading-${stage.sheet}`}>
              <span className="step-icon">
                <StageIcon sheet={stage.sheet} />
              </span>
              <span className="step-num">{stage.sheet}</span>
              {stage.title}
            </h2>
            {stage.essay.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
