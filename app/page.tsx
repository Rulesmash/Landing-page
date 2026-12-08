import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SiteFooter } from "@/components/footer";
import { Voices } from "@/components/voices";

export default function Page() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero />
      <Marquee />
      <Voices />
      <SiteFooter />
    </main>
  );
}
