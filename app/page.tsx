import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Quality } from "@/components/quality";
import { Receive } from "@/components/receive";
import { SiteFooter } from "@/components/footer";

export default function Page() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero />
      <Marquee />
      <Quality />
      <Receive />
      <div className="field" />
      <SiteFooter />
    </main>
  );
}
