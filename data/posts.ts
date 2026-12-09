import { SITE_URL } from "./site";

/**
 * Publish a new note by appending to `posts` and rebuilding.
 * - Unique `slug` becomes `/blog/[slug]`. Sitemap, JSON-LD, and metadata follow.
 * - Generic essay: fill `sections`. Workflow article: `useStages: true` (body from `stages`).
 * - Keep `description` and `keywords` unique to the article.
 * - Close and `cta` point at the studio (Practice, mailto). Do not link a testimonial.
 */
export type PostSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  title: string;
  dek: string;
  description: string;
  date: string;
  keywords: string[];
  lead: string;
  close: string;
  cta: { href: string; label: string };
  useStages?: boolean;
  sections?: PostSection[];
};

export const posts: Post[] = [
  {
    slug: "engineering-workflow",
    title: "Engineering workflow",
    dek: "The six stages from a requirement to a package a manufacturer can build.",
    description:
      "How Nodewise engineers custom hardware: define, architect, prove, design the parts, manufacture, and hand off a production package.",
    date: "2026-12-07",
    keywords: [
      "hardware development process",
      "PCB design",
      "schematic design",
      "design for manufacture",
      "Nodewise",
      "custom hardware",
    ],
    lead: "Nodewise engineers custom hardware so a manufacturer can build the next unit the same way. These six stages are the studio sequence, written out.",
    close:
      "Nodewise takes a custom unit through this sequence so the next one can be built the same way. Practice names the work inside each stage.",
    cta: { href: "/workflow", label: "View our workflow" },
    useStages: true,
  },
];

export function getPosts() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${day} ${months[month - 1]} ${year}`;
}

export function postUrl(slug: string) {
  return `${SITE_URL}/blog/${slug}`;
}
