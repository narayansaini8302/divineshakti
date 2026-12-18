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
  "manpower-staffing": "/images/manpower/manpower-staffing-team.jpg",
  "facility-management": "/images/facility-management/facility-management-team.jpg",
  "material-supply": "/images/material-supply/material-general-supply.jpg",
  "trading-procurement": "/images/material-supply/trading-procurement-logistics.jpg",
  "forklift-services": "/images/forklift/diesel-forklift-service.jpg",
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
    <section id="business-divisions" className="section-pad bg-[#F3EFE7]">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Five Business Divisions"
            title="Complete Business Solutions. One Trusted Partner."
            text="Coordinated workforce, facility, supply, procurement, and material handling divisions structured for industrial reliability."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#334155] transition-colors hover:text-[#C5A875]"
          >
            View All Services
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Modern Bento Grid: Featured Split Hero Card + Supporting Bento Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {services.map((service, idx) => {
            const Icon = icons[service.icon];
            const isFeatured = idx === 0;
            const colSpan =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                  ? "lg:col-span-5"
                  : "lg:col-span-4";
            return (
              <Reveal key={service.slug} delay={idx * 0.05} className={colSpan}>
                <MotionCard>
                  <Link
                    href={`/${service.slug}`}
                    className={`gloss-panel group flex h-full overflow-hidden rounded-2xl border border-[#E8DCC4] bg-white hover:border-[#C5A875] ${
                      isFeatured ? "flex-col md:flex-row" : "flex-col"
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#FAF9F6] ${
                        isFeatured
                          ? "aspect-[3/2] w-full md:aspect-auto md:w-[48%] md:shrink-0"
                          : "aspect-[3/2] w-full"
                      }`}
                    >
                      <Image
                        src={divisionImages[service.slug]}
                        alt={service.title}
                        fill
                        sizes={
                          isFeatured
                            ? "(max-width: 768px) 100vw, 35vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className="object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/25 via-transparent to-transparent" />
                      <div className="absolute left-4 top-4">
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/95 text-[#C5A875] shadow-sm ring-1 ring-[#E8DCC4] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-[#1E293B] group-hover:text-[#E8DCC4]">
                          <Icon size={20} />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A875]">
                        {String(idx + 1).padStart(2, "0")} — Division
                      </span>
                      <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-[#1E293B] transition-colors group-hover:text-[#A68A56]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#64748B]">
                        {service.description}
                      </p>

                      <ul className="mt-4 flex-1 space-y-2 border-t border-[#E8DCC4]/70 pt-4">
                        {divisionBullets[service.slug].map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-center gap-2 text-xs font-semibold text-[#475569]"
                          >
                            <Check size={14} className="shrink-0 text-[#C5A875]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-[#A68A56]">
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
