import type { Metadata } from "next";
import { SiteFooter } from "@/components/footer";
import { Studio } from "@/components/studio";

export const metadata: Metadata = {
  title: "Engineering workflow",
  description:
    "Define, Architect, Prove, Design the parts, Manufacture, and Hand off. The six stages Nodewise takes a custom unit through so a manufacturer can build the next one the same way.",
  alternates: { canonical: "/workflow" },
};

export default function WorkflowPage() {
  return (
    <main id="content" tabIndex={-1}>
      <Studio />
      <SiteFooter />
    </main>
  );
}
