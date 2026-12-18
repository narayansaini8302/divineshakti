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
    <section className="section-pad relative overflow-hidden bg-white text-[#1E293B]">
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(232, 220, 196, 0.35), transparent 45%), radial-gradient(circle at 15% 85%, rgba(243, 239, 231, 0.7), transparent 45%)",
        }}
      />
      <Container>
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-xl border-l-4 border-t-4 border-[#C5A875]" />
              <div className="relative overflow-hidden rounded-2xl border border-[#E8DCC4] bg-white shadow-xl">
                <Image
                  src="/images/manpower/about-divineshakti-team.jpg"
                  alt="DivineShakti industrial supervisors and workforce team in safety gear"
                  width={900}
                  height={800}
                  className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <SectionHeading
                eyebrow="About DivineShakti"
                title="Driven by Reliability. Built for Business Growth."
                text="Operating as Divine Shakti Labour Solution Pvt. Limited, DivineShakti is a multi-service industrial partner delivering workforce, facility, supply, procurement, and equipment solutions."
              />

              <p className="mt-4 leading-7 text-[#475569]">
                We help factories, warehouses, hospitals, and corporate campuses operate smoothly by aligning skilled personnel, structured facility maintenance, bulk material supply, and forklift support under one dependable team.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="gloss-panel rounded-xl border p-5 hover:border-[#C5A875]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A68A56]">Our Mission</p>
                  <h3 className="mt-1.5 text-base font-bold text-[#1E293B]">Dependable Execution</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    To provide quality-focused workforce, supply, and facility support that strengthens daily business operations.
                  </p>
                </div>
                <div className="gloss-panel rounded-xl border p-5 hover:border-[#C5A875]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A68A56]">Our Vision</p>
                  <h3 className="mt-1.5 text-base font-bold text-[#1E293B]">Trusted Partnership</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    To be a premier multi-division partner for integrated industrial and corporate support across India.
                  </p>
                </div>
              </div>

              <div className="gloss-panel mt-6 rounded-xl border p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A68A56]">Core Values</p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {coreValues.map((value) => (
                    <div key={value} className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
                      <CheckCircle2 size={15} className="shrink-0 text-[#C5A875]" />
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
