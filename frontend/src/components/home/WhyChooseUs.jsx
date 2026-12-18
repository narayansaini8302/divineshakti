import {
  Gauge,
  Handshake,
  Layers,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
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
  return (
    <section className="section-pad relative overflow-hidden bg-[#5C071B] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(253, 164, 175,0.28), transparent 45%), radial-gradient(circle at 85% 80%, rgba(197,162,83,0.22), transparent 45%)",
        }}
      />
      <Container>
        <div className="relative z-10">
          <SectionHeading
            centered
            light
            eyebrow="Why Choose Us"
            title="Why Businesses Choose DivineShakti"
            text="Practical industrial expertise, responsive coordination, and a clear commitment to operational reliability."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, desc, Icon], idx) => (
              <Reveal key={title} delay={idx * 0.04}>
                <MotionCard y={-5}>
                  <div className="gloss-panel-dark group flex h-full flex-col rounded-2xl border p-7 backdrop-blur-sm hover:border-[#FDA4AF]/70">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#FCE7EC] text-[#7A0E28] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_22px_rgba(253, 164, 175,0.55)]">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-white">{title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#FCE7EC]/90">{desc}</p>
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
