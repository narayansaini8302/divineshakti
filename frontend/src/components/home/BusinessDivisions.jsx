import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, Forklift, PackageCheck, Truck, Users } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";
import { services } from "@/data/services";

const icons = {
  users: Users,
  building: Building2,
  package: PackageCheck,
  truck: Truck,
  forklift: Forklift,
};

const divisionImages = {
  "manpower-staffing": "/images/manpower/mumbai-factory-workers.jpg",
  "facility-management": "/images/facility-management/mumbai-industrial-facility.jpg",
  "material-supply": "/images/material-supply/india-rice-grains.jpg",
  "trading-procurement": "/images/material-supply/mumbai-metal-warehouse.jpg",
  "forklift-services": "/images/forklift/warehouse-forklift.jpg",
};

const divisionBullets = {
  "manpower-staffing": [
    "Skilled and unskilled workforce",
    "Industrial and factory staffing",
    "Contract and temporary staffing",
    "Recruitment support",
  ],
  "facility-management": [
    "Housekeeping and cleaning",
    "Building maintenance",
    "Electrical and plumbing maintenance",
    "Facility operations",
  ],
  "material-supply": [
    "Food grains and grocery essentials",
    "Cleaning materials",
    "Safety equipment",
    "Industrial consumables",
  ],
  "trading-procurement": [
    "Wholesale trading",
    "Bulk procurement",
    "Vendor sourcing",
    "Institutional purchasing",
  ],
  "forklift-services": [
    "Diesel forklift rental",
    "Industrial equipment rental",
    "Breakdown repair",
    "Preventive maintenance",
  ],
};

export default function BusinessDivisions() {
  return (
    <section id="business-divisions" className="section-pad bg-[#22020B]">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Five Business Divisions"
            title="Complete Business Solutions. One Trusted Partner."
            text="Coordinated workforce, facility, supply, procurement, and material handling divisions structured for industrial reliability."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#E8D5A3] transition-colors hover:text-white"
          >
            View All Services
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {services.map((service, idx) => {
            const Icon = icons[service.icon];
            const isTopRow = idx < 2;
            return (
              <Reveal
                key={service.slug}
                delay={idx * 0.05}
                className={isTopRow ? "md:col-span-3" : "md:col-span-2"}
              >
                <MotionCard>
                  <Link
                    href={`/${service.slug}`}
                    className="gloss-panel-dark group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 hover:border-[#FDA4AF]/60"
                  >
                    <div className={`relative overflow-hidden ${isTopRow ? "h-60" : "h-48"}`}>
                      <Image
                        src={divisionImages[service.slug]}
                        alt={service.title}
                        fill
                        sizes={
                          isTopRow
                            ? "(max-width: 768px) 100vw, 50vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2A020C]/70 via-[#2A020C]/10 to-transparent" />
                      <div className="absolute left-4 top-4">
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#FCE7EC] text-[#7A0E28] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(253, 164, 175,0.55)]">
                          <Icon size={20} />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-[#FDA4AF]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#FCE7EC]/85">
                        {service.description}
                      </p>

                      <ul className="mt-4 flex-1 space-y-2 border-t border-white/15 pt-4">
                        {divisionBullets[service.slug].map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-center gap-2 text-xs font-semibold text-[#FCE7EC]/90"
                          >
                            <Check size={14} className="shrink-0 text-[#C5A253]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#E8D5A3] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                        Explore Service
                        <ArrowRight size={15} />
                      </span>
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
