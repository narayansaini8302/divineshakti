import Link from "next/link";
import { ArrowRight, Building2, Forklift, PackageCheck, Truck, Users } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import HomeCTA from "@/components/home/HomeCTA";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";

const icons = {
  users: Users,
  building: Building2,
  package: PackageCheck,
  truck: Truck,
  forklift: Forklift,
};

export const metadata = createPageMetadata({
  title: "Business Services",
  description:
    "Explore DivineShakti's five core divisions: Manpower & Staffing, Facility Management, Material Supply, Trading & Procurement, and Forklift Services.",
  path: "/services",
  keywords: ["industrial business services India", "contract staffing and procurement"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Integrated Business Support"
        text="Five coordinated service divisions built to support efficient, responsive Indian industrial and commercial operations."
        breadcrumbs={[{ label: "Services" }]}
      />
      <section className="section-pad">
        <Container>
          <SectionHeading
            centered
            eyebrow="DivineShakti Divisions"
            title="Solutions for Every Operational Need"
            text="Select a division below to explore detailed service categories, deployment processes, and industry applications."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = icons[service.icon];
              return (
                <Reveal key={service.slug} delay={idx * 0.05}>
                  <Link
                    href={`/${service.slug}`}
                    className="gloss-panel group flex h-full flex-col rounded-xl border border-[#E8DCC4] p-7 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C5A875]"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--light-teal)] text-[var(--primary)] transition-colors group-hover:bg-[var(--primary)] group-hover:text-white">
                      <Icon size={24} />
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-[var(--heading)]">{service.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text)]">
                      {service.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] transition-transform group-hover:translate-x-1">
                      Explore Service
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
      <HomeCTA />
    </>
  );
}
