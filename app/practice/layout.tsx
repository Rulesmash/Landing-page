import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workflow",
  robots: {
    index: false,
    follow: true,
  },
  alternates: { canonical: "/workflow" },
};

export default function PracticeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
