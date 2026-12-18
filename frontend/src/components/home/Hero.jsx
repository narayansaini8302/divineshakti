"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  Forklift,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import Button from "@/components/common/Button";

const heroFeatures = [
  {
    icon: Users,
    title: "Manpower & Staffing",
    subtitle: "Skilled & General Workforce",
  },
  {
    icon: ShieldCheck,
    title: "Facility & Operations",
    subtitle: "Upkeep, Safety & Maintenance",
  },
  {
    icon: CheckCircle2,
    title: "Supply & Diesel Forklifts",
    subtitle: "Procurement & Equipment Services",
  },
];

const quickDivisions = [
  { label: "Manpower & Staffing", href: "/manpower-staffing", icon: Users },
  { label: "Facility Management", href: "/facility-management", icon: Building2 },
  { label: "Material & General Supply", href: "/material-supply", icon: PackageCheck },
  { label: "Trading & Procurement", href: "/trading-procurement", icon: Truck },
  { label: "Diesel Forklift Rental & Repair", href: "/forklift-services", icon: Forklift },
];

export default function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] flex-col justify-between overflow-hidden bg-[#2A020C] text-white">
      {/* Full-Bleed Background Indian Industrial Photo */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/manpower/hyderabad-plant-team.jpg"
            alt="Indian industrial workers in safety gear at a manufacturing facility"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Balanced Royal Maroon Gradient & Glossy Ambient Lighting */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(42,2,12,0.95)_0%,rgba(42,2,12,0.88)_45%,rgba(74,4,22,0.68)_75%,rgba(42,2,12,0.72)_100%)]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 25%, rgba(163,22,55,0.42), transparent 48%), radial-gradient(circle at 82% 28%, rgba(197,162,83,0.2), transparent 45%)",
          }}
        />
      </div>

      {/* Main Split Editorial Hero Content */}
      <div className="container-shell relative z-10 grid flex-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C5A253]/55 bg-[#4A0416]/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8D5A3] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_rgba(197,162,83,0.18)] backdrop-blur-sm">
            <span className="dot-glow h-2 w-2 rounded-full bg-[#C5A253]" />
            YOUR TRUSTED INDUSTRIAL &amp; BUSINESS PARTNER
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Building Stronger Businesses Through{" "}
            <span className="text-[#FDA4AF]">Reliable Solutions.</span>
          </h1>

          <div className="my-6 h-[3px] w-14 bg-gradient-to-r from-[#C5A253] to-[#E8D5A3]" />

          <p className="max-w-xl text-base leading-7 text-[#FCE7EC]/95 sm:text-lg sm:leading-8">
            From workforce management and facility operations to industrial supply, procurement and diesel forklift services, Divine Shakti Labour Solution Pvt. Limited delivers dependable solutions that keep businesses moving.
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

          <p className="mt-7 flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#FCE7EC]/85 sm:text-sm">
            <ShieldCheck size={16} className="shrink-0 text-[#C5A253]" />
            <span>One Partner. Five Business Divisions. Complete Operational Support.</span>
          </p>
        </motion.div>

        {/* Right Column: Modern Glossy Service Divisions Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="gloss-panel-dark rounded-2xl border border-white/20 p-6 backdrop-blur-md sm:p-7"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDA4AF]">
                Integrated Divisions
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-white">
                How We Support Your Operations
              </h2>
            </div>
            <span className="rounded-lg border border-[#C5A253]/40 bg-[#4A0416]/80 px-2.5 py-1 text-[11px] font-bold text-[#E8D5A3]">
              5 Verticals
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {quickDivisions.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 transition-all duration-500 hover:border-[#FDA4AF]/50 hover:bg-white/[0.11]"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#FCE7EC] text-[#7A0E28] transition-transform duration-500 group-hover:scale-105">
                      <Icon size={16} />
                    </span>
                    <span className="text-sm font-bold text-white">{item.label}</span>
                  </span>
                  <ArrowRight
                    size={15}
                    className="text-[#FDA4AF] transition-transform duration-500 group-hover:translate-x-1"
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-[#FCE7EC]/90">
            <span className="font-semibold">Jaipur, Rajasthan • India</span>
            <a
              href="tel:+919001730121"
              className="inline-flex items-center gap-1.5 font-bold text-[#E8D5A3] transition-colors hover:text-white"
            >
              <Phone size={13} />
              +91 9001730121
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Glossy Feature Strip + Scroll Indicator */}
      <div className="relative z-10 border-t border-white/15 bg-[#2A020C]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
        <div className="container-shell grid gap-4 py-4 sm:grid-cols-3 sm:gap-6 sm:py-5">
          {heroFeatures.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex items-center gap-3.5 rounded-xl p-2 -m-2 transition-colors duration-500 hover:bg-white/[0.06]"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#C5A253]/35 bg-[#4A0416]/85 text-[#C5A253] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-500 group-hover:scale-105">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white transition-colors group-hover:text-[#FCE7EC]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#FCE7EC]/80">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {!hasScrolled && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.35 }}
              className="flex justify-center pb-3"
            >
              <a
                href="#business-divisions"
                aria-label="Scroll to Business Divisions"
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FCE7EC]/75 transition-colors hover:text-[#FDA4AF]"
              >
                <span>Scroll</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowDown size={13} />
                </motion.span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
