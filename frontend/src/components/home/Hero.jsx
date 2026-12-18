"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Layers, ShieldCheck } from "lucide-react";
import Button from "@/components/common/Button";

export default function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#042F2E_0%,#063F3D_55%,#042F2E_100%)] text-white">
      {/* Multi-layer Ambient Lighting & Geometric Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(45,212,191,0.28), transparent 46%), radial-gradient(circle at 82% 75%, rgba(197,162,83,0.2), transparent 45%), linear-gradient(to right, rgba(204,251,241,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(204,251,241,0.045) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 56px 56px, 56px 56px",
        }}
      />

      <div className="container-shell relative z-10 grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C5A253]/55 bg-[#134E4A]/65 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8D5A3] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_rgba(197,162,83,0.18)] backdrop-blur-sm">
            <span className="dot-glow h-2 w-2 rounded-full bg-[#C5A253]" />
            YOUR TRUSTED INDUSTRIAL &amp; BUSINESS PARTNER
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            Building Stronger Businesses Through{" "}
            <span className="text-[#2DD4BF]">Reliable Solutions.</span>
          </h1>

          <div className="my-6 h-[3px] w-14 bg-[#C5A253]" />

          <p className="max-w-xl text-base leading-7 text-[#CCFBF1]/90 sm:text-lg sm:leading-8">
            From workforce management and facility operations to industrial supply, procurement and forklift services, DivineShakti delivers dependable solutions that keep businesses moving.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <Button href="/services">
              Explore Our Services
              <ArrowRight size={16} />
            </Button>
            <Button href="/request-quote" variant="outline">
              Request a Consultation
            </Button>
          </div>

          <p className="mt-8 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#CCFBF1]/85 sm:text-sm">
            <ShieldCheck size={16} className="shrink-0 text-[#C5A253]" />
            <span>One Partner. Five Business Divisions. Complete Operational Support.</span>
          </p>
        </motion.div>

        {/* Right Visual Composition with Floating Information Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative h-[400px] overflow-hidden rounded-2xl border border-[#2DD4BF]/30 shadow-[0_0_55px_rgba(20,184,166,0.22),0_28px_70px_rgba(0,0,0,0.45)] transition-all duration-500 hover:border-[#2DD4BF]/60 hover:shadow-[0_0_70px_rgba(45,212,191,0.3),0_28px_70px_rgba(0,0,0,0.5)] sm:h-[490px]">
            <Image
              src="/images/manpower/hyderabad-plant-team.jpg"
              alt="Indian industrial workers in safety gear at a manufacturing facility"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/85 via-[#042F2E]/20 to-transparent" />

            {/* Floating Glossy Glass Information Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="gloss-panel-dark absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 p-5 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
                    Divine Shakti Labour Solution Pvt. Limited
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    Integrated Workforce &amp; Industrial Support
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#CCFBF1]/85">
                    Manpower, Facility Management, Material Supply, Procurement &amp; Forklift Services.
                  </p>
                </div>
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#C5A253]/40 bg-[#134E4A]/80 text-[#C5A253]">
                  <Layers size={18} />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator (hides once user scrolls down) */}
      <div className="relative z-10 flex h-16 items-start justify-center pb-6">
        <AnimatePresence>
          {!hasScrolled && (
            <motion.a
              href="#business-divisions"
              aria-label="Scroll to Business Divisions"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="inline-flex flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CCFBF1]/70 transition-colors hover:text-[#2DD4BF]"
            >
              <span>Scroll</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={15} />
              </motion.span>
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
