import Image from "next/image";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import HomeCTA from "@/components/home/HomeCTA";
import { industries } from "@/data/industries";
import { createPageMetadata } from "@/lib/seo";

const industryImages = [
  "/images/industries/manufacturing-assembly-line.jpg",
  "/images/forklift/warehouse-forklift.jpg",
  "/images/material-supply/mumbai-metal-warehouse.jpg",
  "/images/manpower/hyderabad-plant-team.jpg",
  "/images/material-supply/mumbai-grocery-supply.jpg",
  "/images/facility-management/mumbai-industrial-facility.jpg",
  "/images/material-supply/india-rice-grains.jpg",
  "/images/facility-management/pune-power-facility.jpg",
];

export const metadata = createPageMetadata({
  title: "Industries We Serve",
  description:
    "DivineShakti manpower, facility management, material supply, procurement, and forklift support across manufacturing, warehousing, logistics, healthcare, and corporate sectors.",
  path: "/industries",
  image: "/images/industries/manufacturing-assembly-line.jpg",
  keywords: ["manufacturing manpower", "warehousing logistics staffing", "industrial facility support"],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Solutions for Diverse Operating Environments"
        text="Flexible workforce, facility, procurement, and material handling support aligned with practical Indian industry requirements."
        breadcrumbs={[{ label: "Industries We Serve" }]}
      />
      <section className="section-pad">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.title} delay={index * 0.04}>
                <article className="gloss-panel group flex h-full flex-col overflow-hidden rounded-xl border border-[#E8DCC4] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C5A875]">
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={industryImages[index]}
                      alt={`${industry.title} operations in India`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-xl font-bold text-[var(--heading)]">{industry.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text)]">
                      {industry.description} DivineShakti coordinates suitable manpower, facility upkeep, bulk material supply, and equipment support tailored to site schedules.
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <HomeCTA />
    </>
  );
}
