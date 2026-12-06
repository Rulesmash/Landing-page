import type { Metadata } from "next";
import { blogDescription } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "Blog — Nodewise",
    template: "%s — Nodewise Blog",
  },
  description: blogDescription,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Nodewise Blog",
    title: "Nodewise Blog",
    description: blogDescription,
  },
  twitter: {
    card: "summary",
    title: "Nodewise Blog",
    description: blogDescription,
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
