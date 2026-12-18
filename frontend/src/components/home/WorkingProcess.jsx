"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";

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
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section-pad bg-[#F3EFE7] text-[#1E293B]">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E8DCC4] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#A68A56] shadow-xs">
            Our Working Process
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
            Structured From Requirement to Ongoing Support
          </h2>
          <p className="mt-4 text-base leading-7 text-[#64748B]">
            A clear five-stage operational timeline built for accountability and consistent delivery. Click or hover any stage to inspect.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="pointer-events-none absolute left-8 right-8 top-6 hidden h-1 overflow-hidden rounded-full bg-[#E8DCC4] md:block">
            <motion.div
              animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#C5A875] to-[#1E293B]"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-5">
            {steps.map(([num, title, desc], index) => {
              const isSelected = activeStep === index;
              const isPassed = index <= activeStep;
              return (
                <Reveal key={num} delay={index * 0.06}>
                  <MotionCard y={-5}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveStep(index)}
                      onClick={() => setActiveStep(index)}
                      className={`group relative flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-all duration-500 ${
                        isSelected
                          ? "border-[#C5A875] bg-white shadow-[0_18px_38px_rgba(30,41,59,0.1)]"
                          : "border-[#E8DCC4] bg-white/90 shadow-sm hover:border-[#C5A875]/70 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <div className="relative z-10 flex items-center justify-between">
                        <span
                          className={`grid h-12 w-12 place-items-center rounded-xl border text-sm font-extrabold transition-all duration-300 group-hover:scale-110 ${
                            isPassed
                              ? "border-[#1E293B] bg-[#1E293B] text-[#E8DCC4] shadow-[0_8px_18px_rgba(30,41,59,0.18)]"
                              : "border-[#E8DCC4] bg-[#FAF9F6] text-[#475569]"
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-colors ${
                            isSelected ? "bg-[#C5A875]" : "bg-[#E8DCC4]"
                          }`}
                        />
                      </div>
                      <h3 className="mt-5 text-base font-extrabold leading-snug text-[#1E293B]">
                        {title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-[#64748B]">{desc}</p>
                    </button>
                  </MotionCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
