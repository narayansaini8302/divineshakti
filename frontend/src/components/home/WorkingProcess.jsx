"use client";

import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";
import { viewportConfig } from "@/animations/animationConfig";

const steps = [
  [
    "01",
    "Understand Your Requirements",
    "We assess your site scope, workforce mix, material specifications, and timelines.",
  ],
  [
    "02",
    "Plan the Right Solution",
    "We structure a practical staffing, facility, supply, or equipment execution plan.",
  ],
  [
    "03",
    "Deploy Resources",
    "Vetted personnel, bulk materials, or forklift units are mobilized on schedule.",
  ],
  [
    "04",
    "Monitor & Manage",
    "Active on-ground supervision, quality checks, and responsive issue resolution.",
  ],
  [
    "05",
    "Deliver Consistent Support",
    "Continuous coordination and scalable adjustments as your business grows.",
  ],
];

export default function WorkingProcess() {
  return (
    <section className="section-pad bg-[#E6F7F4]">
      <Container>
        <SectionHeading
          centered
          eyebrow="Our Working Process"
          title="Structured From Requirement to Ongoing Support"
          text="A clear five-stage operational timeline built for accountability and consistent delivery."
        />

        <div className="relative mt-14">
          {/* Animated horizontal connector on desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-8 right-8 top-6 hidden h-0.5 origin-left bg-[#99F6E4] md:block"
          />

          <div className="grid gap-5 md:grid-cols-5">
            {steps.map(([num, title, desc], index) => (
              <Reveal key={num} delay={index * 0.06}>
                <MotionCard y={-5}>
                  <div className="gloss-panel group relative flex h-full flex-col rounded-2xl border border-white/80 p-6 hover:border-[#99F6E4]">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0F766E] text-sm font-extrabold text-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#115E59] group-hover:shadow-[0_0_20px_rgba(20,184,166,0.45)]">
                        {num}
                      </span>
                      <span className="dot-glow h-2 w-2 rounded-full bg-[#C5A253]" />
                    </div>
                    <h3 className="mt-5 text-base font-extrabold leading-snug text-[#1E293B]">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#64748B]">{desc}</p>
                  </div>
                </MotionCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
