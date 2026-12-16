import { Compare } from "@/components/site/compare";
import { Diptych } from "@/components/site/diptych";
import { FishLayer } from "@/components/site/fish-layer";
import { Footer } from "@/components/site/footer";
import { FullBleed } from "@/components/site/full-bleed";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Intro } from "@/components/site/intro";
import { Recipes } from "@/components/site/recipes";
import { Services } from "@/components/site/services";
import { Shop } from "@/components/site/shop";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Statement } from "@/components/site/statement";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Intro />
      <Header />
      <main>
        <div className="relative">
          <Hero />
          <div className="relative z-[57] bg-background">
            <Statement />
          </div>
          <FishLayer />
        </div>
        <div className="relative z-[57] bg-background">
          <FullBleed
            src="/photos/brand/caviar-bowls-glass.jpg"
            alt="Bowls of caviar set out on a glass table"
            label="Packed to order"
            title="Every tin is filled by hand in our shop on Eastlake."
          />
          <div className="relative z-[1] bg-background">
          <Shop />
          <section
            aria-label="From the Northwest"
            className="flex flex-col gap-px bg-border"
          >
            <Diptych
              photo="/photos/rainier.jpg"
              photoAlt="Mount Rainier under a clear blue sky"
              species="paddlefish"
              caption="American Paddlefish"
              title="Raised slowly, in the Northwest."
              body="Sturgeon take years to mature, and good caviar can't be hurried. We work with farms that respect that pace."
              cta="How we source"
            />
            <Diptych
              photo="/photos/ikura-bowl.jpg"
              photoAlt="A white bowl filled with bright orange salmon roe"
              species="osetra"
              caption="Ikura"
              title="Bright, briny and made for sharing."
              body="Big, glossy pearls of salmon roe. The friendliest tin in the shop, and the first to disappear at a party."
              cta="Shop ikura"
              reverse
            />
          </section>
          <Recipes />
          <Compare />
          <Services />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
