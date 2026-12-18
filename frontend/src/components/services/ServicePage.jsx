import Image from "next/image";
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock, Layers, ShieldCheck } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import Reveal from "@/components/common/Reveal";
import JsonLd from "@/components/seo/JsonLd";

const serviceStandards = [
  {
    title: "Requirement-Led Scoping",
    text: "Every engagement starts with a clear assessment of your site conditions, shift structure, technical specifications, and delivery timelines.",
    icon: ClipboardCheck,
  },
  {
    title: "Quality & Safety Discipline",
    text: "We emphasize structured orientation, pre-dispatch verification, and consistent on-site safety and hygiene practices.",
    icon: ShieldCheck,
  },
  {
    title: "Scalable Capacity",
    text: "Whether supporting steady annual operations or seasonal production peaks, our coordination adapts to changing site demand.",
    icon: Layers,
  },
  {
    title: "Responsive Coordination",
    text: "Direct communication channels with our Jaipur coordination team ensure rapid issue resolution and uninterrupted daily operations.",
    icon: Clock,
  },
];

export default function ServicePage({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  categories,
  benefits,
  process,
  industries,
  cta,
  subSections,
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description,
          provider: {
            "@type": "Organization",
            name: "DivineShakti",
            legalName: "Divine Shakti Labour Solution Pvt. Limited",
          },
          serviceType: eyebrow,
        }}
      />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        text={description}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: title }]}
      />

      <section className="section-pad">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <SectionHeading eyebrow="Service Overview" title={title} text={description} />
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {categories.map((item) => (
                    <div
                      key={item}
                      className="gloss-panel flex items-start gap-2.5 rounded-lg border border-[#E8DCC4] px-3.5 py-2.5 text-sm font-semibold text-[var(--heading)] transition-transform duration-500 hover:-translate-y-0.5 hover:border-[#C5A875]"
                    >
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-xl border border-[#E8DCC4] bg-[#FAF9F6] shadow-lg">
                <Image
                  src={image}
                  alt={imageAlt || title}
                  width={900}
                  height={600}
                  className="block h-auto w-full transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {subSections && subSections.length > 0 && (
        <section className="section-pad border-y border-[var(--border-subtle)] bg-[var(--surface)]">
          <Container>
            <div className="grid gap-8 lg:grid-cols-2">
              {subSections.map((sub, idx) => (
                <Reveal key={sub.id} delay={idx * 0.06}>
                  <div
                    id={sub.id}
                    className="scroll-mt-24 h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-alt)] p-7"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      {sub.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold text-[var(--heading)]">
                      {sub.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--text)]">{sub.description}</p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {sub.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm font-semibold text-[var(--heading)]"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button href="/request-quote" variant="teal">
                        {sub.ctaLabel}
                        <ArrowRight size={15} />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="section-pad bg-[var(--background)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <SectionHeading eyebrow="Key Benefits" title="Designed for Reliable Operations" />
                <div className="mt-7 space-y-3">
                  {benefits.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4"
                    >
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <p className="text-sm font-semibold text-[var(--heading)] sm:text-base">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <SectionHeading eyebrow="Deployment" title="A Clear Working Process" />
                <div className="mt-7 space-y-3">
                  {process.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4"
                    >
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--primary)] text-sm font-extrabold text-white">
                        {index + 1}
                      </div>
                      <p className="text-sm font-semibold text-[var(--heading)] sm:text-base">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad border-t border-[#E8DCC4] bg-[#F3EFE7]">
        <Container>
          <SectionHeading
            centered
            eyebrow="Service Assurance"
            title="Operational Standards Across Every Engagement"
            text="Structured processes and accountable supervision designed to keep your operations running without disruption."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceStandards.map((std, idx) => {
              const Icon = std.icon;
              return (
                <Reveal key={std.title} delay={idx * 0.05}>
                  <div className="gloss-panel flex h-full flex-col rounded-2xl border border-[#E8DCC4] bg-white p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#E8DCC4] bg-[#FAF9F6] text-[#C5A875]">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-5 text-base font-extrabold text-[#1E293B]">{std.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#64748B]">{std.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container>
          <SectionHeading eyebrow="Relevant Industries" title="Supporting Diverse Business Environments" />
          <div className="mt-7 flex flex-wrap gap-3">
            {industries.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-[#E8DCC4] bg-[#FAF9F6] px-4 py-2 text-sm font-bold text-[#1E293B]"
              >
                {item}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-[#C5A875]/30 bg-[#1E293B] py-16 text-white">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-white">{cta}</h2>
              <p className="mt-3 max-w-2xl text-[#E8DCC4]">
                Share your requirements and our team will coordinate a practical, responsive solution.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="outline">
                Contact Us
              </Button>
              <Button href="/request-quote" variant="gold">
                Request a Quote
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
