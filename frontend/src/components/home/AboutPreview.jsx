import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import Reveal from "@/components/common/Reveal";

const coreValues = [
  "Accountable workforce coordination",
  "Consistent operational quality",
  "Transparent B2B communication",
  "Long-term client partnerships",
];

export default function AboutPreview() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#3A0311] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(253, 164, 175,0.25), transparent 45%), radial-gradient(circle at 15% 85%, rgba(197,162,83,0.18), transparent 45%)",
        }}
      />
      <Container>
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-xl border-l-4 border-t-4 border-[#C5A253]" />
              <div className="relative overflow-hidden rounded-2xl border border-[#A31637]/30 shadow-2xl">
                <Image
                  src="/images/hero/india-industrial-hero.jpg"
                  alt="Indian factory production operators working in Mumbai"
                  width={900}
                  height={650}
                  className="h-[460px] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <SectionHeading
                light
                eyebrow="About DivineShakti"
                title="Driven by Reliability. Built for Business Growth."
                text="Operating as Divine Shakti Labour Solution Pvt. Limited, DivineShakti is a multi-service industrial partner delivering workforce, facility, supply, procurement, and equipment solutions."
              />

              <p className="mt-4 leading-7 text-[#FCE7EC]/90">
                We help factories, warehouses, construction sites, hospitals, and corporate campuses operate smoothly by aligning skilled personnel, structured facility maintenance, bulk material supply, and forklift support under one dependable team.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="gloss-panel-dark rounded-xl border p-5 hover:border-[#FDA4AF]/60">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E8D5A3]">Our Mission</p>
                  <h3 className="mt-1.5 text-base font-bold text-white">Dependable Execution</h3>
                  <p className="mt-2 text-sm leading-6 text-[#FCE7EC]/90">
                    To provide quality-focused workforce, supply, and facility support that strengthens daily business operations.
                  </p>
                </div>
                <div className="gloss-panel-dark rounded-xl border p-5 hover:border-[#FDA4AF]/60">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E8D5A3]">Our Vision</p>
                  <h3 className="mt-1.5 text-base font-bold text-white">Trusted Partnership</h3>
                  <p className="mt-2 text-sm leading-6 text-[#FCE7EC]/90">
                    To be a premier multi-division partner for integrated industrial and corporate support across India.
                  </p>
                </div>
              </div>

              <div className="gloss-panel-dark mt-6 rounded-xl border p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FDA4AF]">Core Values</p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {coreValues.map((value) => (
                    <div key={value} className="flex items-center gap-2 text-sm font-semibold text-white">
                      <CheckCircle2 size={15} className="shrink-0 text-[#C5A253]" />
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <Button href="/about" variant="gold">
                  Read More
                  <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
