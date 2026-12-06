import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SiteFooter } from "@/components/footer";
import { Studio } from "@/components/studio";

export default function Page() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero />
      <Marquee />
      <Studio />
      <SiteFooter />
    </main>
  );
}
