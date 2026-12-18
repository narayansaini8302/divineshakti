import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Layers, ShieldCheck, Truck } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import HomeCTA from "@/components/home/HomeCTA";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Capabilities & Engagement Models",
  description:
    "Explore DivineShakti's B2B engagement models, operational capabilities, quality controls, and multi-sector execution frameworks across India.",
  path: "/clients-projects",
  keywords: ["B2B staffing models", "facility maintenance contracts", "bulk supply capabilities"],
});

const models = [
  {
    icon: Layers,
    title: "Dedicated Site Staffing & Shift Teams",
    sector: "Manufacturing, Warehousing & Construction",
    scope:
      "Structured deployment of skilled operators, helpers, security, and supervisory staff aligned with multi-shift plant or project schedules.",
    deliverables: [
      "Role-matched workforce mobilization",
      "Attendance & shift coordination",
      "Safety & site-rule orientation",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Annual Facility & Utility Maintenance",
    sector: "Corporate Offices, Healthcare & Educational Campuses",
    scope:
      "End-to-end commercial housekeeping, sanitation, electrical, and plumbing upkeep under scheduled daily and preventive routines.",
    deliverables: [
      "Daily housekeeping & deep cleaning",
      "Preventive electrical & plumbing checks",
      "Consumables & hygiene restocking",
    ],
  },
  {
    icon: Truck,
    title: "Institutional Bulk Material & Grain Supply",
    sector: "Hospitality, Canteens, Factories & Institutions",
    scope:
      "Consolidated sourcing and scheduled delivery of food grains, groceries, cleaning chemicals, office stationery, and industrial PPE.",
    deliverables: [
      "Multi-category consolidated indents",
      "Pre-dispatch quantity & quality review",
      "Coordinated doorstep delivery",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Forklift Fleet Rental & Breakdown Support",
    sector: "Logistics Hubs, Godowns & Industrial Yards",
    scope:
      "Short-term and long-term diesel forklift rentals paired with hydraulic, engine, and preventive maintenance support.",
    deliverables: [
      "Flexible rental durations",
      "Preventive inspection schedules",
      "Responsive breakdown repair",
    ],
  },
];

export default function ClientsProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities & Partnerships"
        title="Operational Capabilities & Engagement Models"
        text="How DivineShakti structures B2B partnerships across workforce, facility operations, bulk procurement, and material handling."
        breadcrumbs={[{ label: "Capabilities & Sectors" }]}
      />

      <section className="section-pad">
        <Container>
          <SectionHeading
            centered
            eyebrow="Execution Frameworks"
            title="Built for Measurable Site Reliability"
            text="We tailor every engagement around your site requirements, safety standards, and delivery timelines."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {models.map((model, idx) => {
              const Icon = model.icon;
              return (
                <Reveal key={model.title} delay={idx * 0.05}>
                  <div className="gloss-panel group flex h-full flex-col rounded-2xl border border-[#E8DCC4] p-7 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C5A875]">
                    <div className="flex items-center gap-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--light-teal)] text-[var(--primary)]">
                        <Icon size={23} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                          {model.sector}
                        </p>
                        <h2 className="mt-1 text-xl font-extrabold text-[var(--heading)]">
                          {model.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 flex-1 text-sm leading-7 text-[var(--text)]">
                      {model.scope}
                    </p>

                    <div className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                      {model.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-semibold text-[var(--heading)]"
                        >
                          <CheckCircle2 size={16} className="shrink-0 text-[var(--primary)]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--background)] p-8 text-center">
            <h3 className="text-xl font-bold text-[var(--heading)]">
              Request a Tailored Service Proposal
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[var(--text)]">
              Verified client references and project case summaries are shared directly during formal B2B discussions and vendor onboarding.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--primary-dark)]"
              >
                Request a Quote
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-6 py-3 text-sm font-bold text-[var(--heading)] transition hover:border-[var(--primary)]"
              >
                View Operations Gallery
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <HomeCTA />
    </>
  );
}
