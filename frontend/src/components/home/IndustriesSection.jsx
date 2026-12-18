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
    image: "/images/industries/manufacturing-assembly-line.jpg",
  },
  {
    title: "Warehousing & Logistics",
    description: "Material handling teams, forklift rental, repair, and storage support.",
    image: "/images/forklift/diesel-forklift-service.jpg",
  },
  {
    title: "Corporate Offices",
    description: "Administrative staffing, housekeeping, electrical, and facility maintenance.",
    image: "/images/manpower/manpower-staffing-team.jpg",
  },
  {
    title: "Hospitality",
    description: "Housekeeping teams, food grain supply, and property maintenance.",
    image: "/images/material-supply/material-general-supply.jpg",
  },
  {
    title: "Retail & Distribution",
    description: "Bulk provisions, packaging supplies, and wholesale procurement.",
    image: "/images/material-supply/trading-procurement-logistics.jpg",
  },
  {
    title: "Industrial Operations",
    description: "Multi-division workforce, power utility maintenance, and equipment readiness.",
    image: "/images/facility-management/facility-management-team.jpg",
  },
];

export default function IndustriesSection() {
  return (
    <section className="section-pad bg-[#FAF9F6]">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Built for Diverse Operating Environments"
            text="Tailored workforce, facility, supply, and equipment support across India's core commercial and industrial sectors."
          />
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#334155] transition-colors hover:text-[#C5A875]"
          >
            Explore All Industries
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industryCards.map((industry, index) => {
            return (
              <Reveal
                key={industry.title}
                delay={index * 0.04}
              >
                <MotionCard y={-5}>
                  <Link
                    href="/industries"
                    className="glow-card group relative block aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#E8DCC4] shadow-sm hover:border-[#C5A875]"
                  >
                    <Image
                      src={industry.image}
                      alt={`${industry.title} operations`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/90 via-[#1E293B]/45 to-[#1E293B]/15 transition-opacity duration-300 group-hover:from-[#1E293B]/95" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <h3 className="text-xl font-extrabold text-white">{industry.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#E8DCC4]/95">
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
