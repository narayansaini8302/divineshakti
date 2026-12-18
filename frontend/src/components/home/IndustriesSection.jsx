import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";

const industryCards = [
  {
    title: "Manufacturing",
    description: "Production operators, plant staffing, facility upkeep, and industrial supply.",
    image: "/images/industries/mumbai-machinery-workshop.jpg",
  },
  {
    title: "Warehousing & Logistics",
    description: "Material handling teams, forklift rental, repair, and storage support.",
    image: "/images/forklift/warehouse-forklift.jpg",
  },
  {
    title: "Construction",
    description: "Skilled civil labour, site support, and bulk project material coordination.",
    image: "/images/manpower/kerala-construction-workers.jpg",
  },
  {
    title: "Corporate Offices",
    description: "Administrative staffing, housekeeping, electrical, and facility maintenance.",
    image: "/images/facility-management/mumbai-industrial-facility.jpg",
  },
  {
    title: "Hospitality",
    description: "Housekeeping teams, food grain supply, and property maintenance.",
    image: "/images/material-supply/india-rice-grains.jpg",
  },
  {
    title: "Retail & Distribution",
    description: "Bulk provisions, packaging supplies, and wholesale procurement.",
    image: "/images/material-supply/mumbai-grocery-supply.jpg",
  },
  {
    title: "Industrial Operations",
    description: "Multi-division workforce, power utility maintenance, and equipment readiness.",
    image: "/images/facility-management/pune-power-facility.jpg",
  },
];

export default function IndustriesSection() {
  return (
    <section className="section-pad bg-[#F1F5F9]">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Built for Diverse Operating Environments"
            text="Tailored workforce, facility, supply, and equipment support across India's core commercial and industrial sectors."
          />
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0F766E] transition-colors hover:text-[#115E59]"
          >
            Explore All Industries
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industryCards.map((industry, index) => {
            const isFeatured = index === 0;
            return (
              <Reveal
                key={industry.title}
                delay={index * 0.04}
                className={isFeatured ? "sm:col-span-2" : ""}
              >
                <MotionCard y={-5}>
                  <Link
                    href="/industries"
                    className="glow-card group relative block h-64 overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-sm hover:border-[#2DD4BF]/70"
                  >
                    <Image
                      src={industry.image}
                      alt={`${industry.title} operations`}
                      fill
                      sizes={isFeatured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/90 via-[#042F2E]/45 to-[#042F2E]/15 transition-opacity duration-300 group-hover:from-[#042F2E]/95" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <h3 className="text-xl font-extrabold text-white">{industry.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#CCFBF1]/90">
                        {industry.description}
                      </p>
                    </div>
                  </Link>
                </MotionCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
