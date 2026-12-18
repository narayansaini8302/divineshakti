import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import HomeCTA from "@/components/home/HomeCTA";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Working Process",
  description:
    "A clear six-step process for discussing, planning, sourcing, executing, and supporting DivineShakti workforce and industrial services.",
  path: "/our-process",
  keywords: ["workforce deployment process", "industrial service workflow"],
});

const steps = [
  [
    "Requirement Discussion",
    "We understand the exact operational scope, site conditions, timelines, shift schedules, and service priorities.",
  ],
  [
    "Service Planning",
    "We define the practical service structure, staffing or supply plan, safety expectations, and clear responsibilities.",
  ],
  [
    "Resource & Vendor Coordination",
    "We organize vetted personnel, verified suppliers, consumables, or forklift equipment required for delivery.",
  ],
  [
    "Execution & Delivery",
    "We coordinate timely workforce mobilization, bulk material dispatch, facility operations, or equipment deployment.",
  ],
  [
    "Quality Monitoring",
    "We review on-ground performance, adherence to schedules, and resolve operational issues proactively.",
  ],
  [
    "Ongoing Support",
    "We maintain direct communication and scale or adjust support smoothly as your business needs evolve.",
  ],
];

export default function OurProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How We Work"
        title="A Clear Process from Requirement to Support"
        text="Structured six-step coordination for consistent, accountable, and responsive service delivery."
        breadcrumbs={[{ label: "Our Working Process" }]}
      />
      <section className="section-pad">
        <Container>
          <SectionHeading
            centered
            eyebrow="Working Process"
            title="Six Steps to Reliable Execution"
            text="Every engagement follows a disciplined operational workflow designed to keep your site running smoothly."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {steps.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.05}>
                <div className="gloss-panel group flex h-full gap-5 rounded-xl border border-[#E8DCC4] p-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#C5A875]">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[var(--primary)] text-lg font-extrabold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--heading)]">{title}</h2>
                    <p className="mt-2 text-sm leading-6 text-[var(--text)]">{text}</p>
                  </div>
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
