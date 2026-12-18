"use client";

import { useState } from "react";
import {
  Gauge,
  Handshake,
  Layers,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";

const features = [
  [
    "Multi-service expertise",
    "Integrated coordination across manpower, facility management, material supply, procurement, and forklift services.",
    Layers,
  ],
  [
    "Reliable workforce",
    "Organized mobilization and dependable personnel aligned with industrial and commercial shift schedules.",
    ShieldCheck,
  ],
  [
    "Operational efficiency",
    "Streamlined vendor, material, and equipment support designed to reduce daily operational friction.",
    Gauge,
  ],
  [
    "Quality-focused execution",
    "Structured supervision, pre-dispatch verification, and consistent service monitoring.",
    Settings2,
  ],
  [
    "Flexible business solutions",
    "Scalable arrangements tailored to short-term project peaks and long-term operational contracts.",
    SlidersHorizontal,
  ],
  [
    "Long-term partnership approach",
    "Transparent communication and responsive follow-through built around lasting client trust.",
    Handshake,
  ],
];

export default function WhyChooseUs() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="section-pad relative overflow-hidden bg-white text-[#1E293B]">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(232, 220, 196, 0.35), transparent 42%), radial-gradient(circle at 88% 82%, rgba(243, 239, 231, 0.65), transparent 42%)",
        }}
      />
      <Container>
        <div className="relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8DCC4] bg-[#FAF9F6] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#A68A56]">
              Why Choose Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
              Why Businesses Choose DivineShakti
            </h2>
            <p className="mt-4 text-base leading-7 text-[#64748B]">
              Practical industrial expertise, responsive coordination, and a clear commitment to operational reliability.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, desc, Icon], idx) => {
              const isActive = activeIdx === idx;
              return (
                <Reveal key={title} delay={idx * 0.04}>
                  <MotionCard y={-5}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className={`group flex h-full w-full flex-col rounded-2xl border p-7 text-left transition-all duration-500 ${
                        isActive
                          ? "border-[#C5A875] bg-[#FAF9F6] shadow-[0_18px_40px_rgba(30,41,59,0.09)]"
                          : "border-[#E2E8F0] bg-white shadow-sm hover:border-[#E8DCC4] hover:bg-[#FAF9F6]/60 hover:shadow-md"
                      }`}
                    >
                      <div
                        className={`grid h-12 w-12 place-items-center rounded-xl transition-all duration-300 group-hover:scale-110 ${
                          isActive
                            ? "bg-[#1E293B] text-[#E8DCC4] shadow-[0_8px_20px_rgba(30,41,59,0.22)]"
                            : "bg-[#F3EFE7] text-[#C5A875] group-hover:bg-[#1E293B] group-hover:text-[#E8DCC4]"
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <h3 className="mt-5 text-lg font-extrabold text-[#1E293B]">{title}</h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#64748B]">{desc}</p>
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
