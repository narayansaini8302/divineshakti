import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import GalleryClient from "@/components/gallery/GalleryClient";
import HomeCTA from "@/components/home/HomeCTA";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Operations Gallery",
  description:
    "Explore authentic Indian industrial, workforce, facility management, material supply, and warehouse forklift photography across DivineShakti service sectors.",
  path: "/gallery",
  image: "/images/hero/india-industrial-hero.jpg",
  keywords: ["Indian industrial operations gallery", "warehouse forklift operations"],
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Operations Gallery"
        title="Indian Industrial & Workforce Environments"
        text="A curated visual showcase of real Indian manufacturing, construction, facility operations, bulk material supply, and warehouse handling environments."
        breadcrumbs={[{ label: "Operations Gallery" }]}
      />
      <section className="section-pad">
        <Container>
          <SectionHeading
            centered
            eyebrow="Visual Showcase"
            title="Across Five Service Divisions"
            text="Filter by service division or click any photograph to inspect operational details."
          />
          <div className="mt-10">
            <GalleryClient />
          </div>
        </Container>
      </section>
      <HomeCTA />
    </>
  );
}
