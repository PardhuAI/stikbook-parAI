import { Container } from "@/components/layout/container";
import { Hero } from "@/components/home/hero";
import { ProductPreview } from "@/components/home/product-preview";
import { ForCreators } from "@/components/home/for-creators";
import { ForBusinesses } from "@/components/home/for-businesses";
import { FeaturesGrid } from "@/components/home/features-grid";
import { Safety } from "@/components/home/safety";
import { Faq } from "@/components/home/faq";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/json-ld";
import { FadeIn } from "@/components/ui/fade-in";

export default function Page() {
  return (
    <>
      <JsonLd id="ld-website" data={websiteJsonLd()} />
      <JsonLd id="ld-organization" data={organizationJsonLd()} />

      <FadeIn>
        <Container as="section" className="pt-12 pb-20 md:pt-20 md:pb-28">
          <Hero />
        </Container>
      </FadeIn>

      <FadeIn>
        <section className="border-t border-border bg-bg-soft py-20 md:py-28">
          <Container>
            <ProductPreview />
          </Container>
        </section>
      </FadeIn>

      <FadeIn>
        <ForCreators />
      </FadeIn>

      <FadeIn>
        <ForBusinesses />
      </FadeIn>

      <FadeIn>
        <FeaturesGrid />
      </FadeIn>

      <FadeIn>
        <Safety />
      </FadeIn>

      <FadeIn>
        <section className="py-20 md:py-28">
          <Container>
            <Faq />
          </Container>
        </section>
      </FadeIn>
    </>
  );
}
