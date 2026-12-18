import Image from "next/image";
import { ShieldCheck, Target, Users, Wrench } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import HomeCTA from "@/components/home/HomeCTA";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Divine Shakti Labour Solution Pvt. Limited and our commitment to dependable workforce, facility, supply, procurement, and forklift services across India.",
  path: "/about",
  image: "/images/manpower/about-divineshakti-team.jpg",
  keywords: ["about DivineShakti", "Divine Shakti Labour Solution Pvt. Limited"],
});

const values = [
  ["Operational Clarity", "Clear scope definition, transparent communication, and structured execution.", Target],
  ["Workforce Accountability", "Organized deployment and attentive site coordination.", Users],
  ["Quality-Conscious Supply", "Careful sourcing and verification across material and trading orders.", ShieldCheck],
  ["Equipment Readiness", "Responsive forklift rental and maintenance support to minimize downtime.", Wrench],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DivineShakti"
        title="Building Dependable Business Partnerships"
        text="DivineShakti is the business name of Divine Shakti Labour Solution Pvt. Limited, delivering practical workforce, operations, and industrial support across India."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Who We Are"
                  title="Service Quality Built Around Your Requirements"
                  text="We coordinate integrated solutions across manpower staffing, facility management, material supply, bulk procurement, and forklift services."
                />
                <p className="mt-6 leading-7 text-[var(--text)]">
                  Businesses operating factories, warehouses, construction sites, hospitals, and corporate campuses require reliable partners who understand day-to-day operational realities. DivineShakti bridges workforce readiness, facility upkeep, supply chain sourcing, and material handling equipment under one coordinated corporate structure.
                </p>
                <p className="mt-4 leading-7 text-[var(--text)]">
                  Our focus is straightforward: listen carefully to your operational requirements, mobilize dependable resources, and maintain responsive support throughout every engagement.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] shadow-lg">
                <Image
                  src="/images/manpower/about-divineshakti-team.jpg"
                  alt="DivineShakti industrial supervisors and workforce team in safety gear"
                  width={900}
                  height={800}
                  className="block h-auto w-full"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-[var(--background)]">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Our Mission</p>
                <h2 className="mt-3 text-2xl font-extrabold text-[var(--heading)]">
                  Dependable support that helps clients operate with confidence.
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text)]">
                  To deliver organized manpower, facility management, material procurement, and forklift services that reduce operational friction and support consistent business performance.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Our Vision</p>
                <h2 className="mt-3 text-2xl font-extrabold text-[var(--heading)]">
                  A trusted partner for integrated workforce and industrial solutions.
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text)]">
                  To build enduring B2B partnerships across India through service reliability, responsive coordination, and practical operational standards.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([title, desc, Icon], idx) => (
              <Reveal key={title} delay={idx * 0.05}>
                <div className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--light-teal)] text-[var(--primary)]">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[var(--heading)]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text)]">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <HomeCTA />
    </>
  );
}
