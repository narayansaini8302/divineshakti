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
    divisionIndex: 0,
  },
  {
    icon: ShieldCheck,
    title: "Facility & Operations",
    subtitle: "Upkeep, Safety & Maintenance",
    divisionIndex: 1,
  },
  {
    icon: CheckCircle2,
    title: "Supply & Diesel Forklifts",
    subtitle: "Procurement & Equipment Services",
    divisionIndex: 4,
  },
];

const quickDivisions = [
  {
    label: "Manpower & Staffing",
    href: "/manpower-staffing",
    icon: Users,
    image: "/images/manpower/manpower-staffing-team.jpg",
    summary: "Skilled operators, industrial labour, security, housekeeping & contract staffing.",
  },
  {
    label: "Facility Management",
    href: "/facility-management",
    icon: Building2,
    image: "/images/facility-management/facility-management-team.jpg",
    summary: "Commercial housekeeping, industrial cleaning, electrical & plumbing upkeep.",
  },
  {
    label: "Material & General Supply",
    href: "/material-supply",
    icon: PackageCheck,
    image: "/images/material-supply/material-general-supply.jpg",
    summary: "Bulk food grains, hygiene chemicals, safety PPE & industrial consumables.",
  },
  {
    label: "Trading & Procurement",
    href: "/trading-procurement",
    icon: Truck,
    image: "/images/material-supply/trading-procurement-logistics.jpg",
    summary: "Wholesale trading, vendor sourcing & institutional bulk purchasing.",
  },
  {
    label: "Diesel Forklift Rental & Repair",
    href: "/forklift-services",
    icon: Forklift,
    image: "/images/forklift/diesel-forklift-service.jpg",
    summary: "Short/long-term diesel forklift rental, breakdown repair & preventive servicing.",
  },
];

export default function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDivision = quickDivisions[activeIndex];

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] flex-col justify-between overflow-hidden bg-[#FAF9F6] text-[#1E293B]">
      {/* Subtle Ambient Warm-White & Champagne Lighting */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(232, 220, 196, 0.45), transparent 46%), radial-gradient(circle at 12% 78%, rgba(243, 239, 231, 0.85), transparent 50%)",
        }}
      />

      {/* Main Split Editorial Hero Content */}
      <div className="container-shell relative z-10 grid flex-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* Left Column: Editorial Typography & Division Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#E8DCC4] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#334155] shadow-xs">
            <span className="dot-glow h-2 w-2 rounded-full bg-[#C5A875]" />
            YOUR TRUSTED INDUSTRIAL &amp; BUSINESS PARTNER
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-[#1E293B] sm:text-5xl lg:text-[54px]">
            Supporting Business Growth with{" "}
            <span className="text-[#C5A875]">Excellence and Reliability</span>
          </h1>

          <div className="my-6 h-[3px] w-14 bg-gradient-to-r from-[#C5A875] to-[#E8DCC4]" />

          <p className="max-w-xl text-base leading-7 text-[#64748B] sm:text-lg sm:leading-8">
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

          {/* Interactive Division Selector Pills */}
          <div className="mt-8 border-t border-[#E8DCC4] pt-5">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A68A56]">
              Explore Five Business Divisions
            </p>
            <div className="flex flex-wrap gap-2">
              {quickDivisions.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ${
                      isSelected
                        ? "border-[#1E293B] bg-[#1E293B] text-[#E8DCC4] shadow-xs"
                        : "border-[#E8DCC4] bg-white text-[#475569] hover:border-[#C5A875] hover:text-[#1E293B]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Large Framed Workforce Photograph + Floating Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -right-3 -top-3 hidden h-28 w-28 rounded-tr-2xl border-r-2 border-t-2 border-[#C5A875] sm:block" />
          <div className="relative overflow-hidden rounded-2xl border border-[#E8DCC4] bg-white p-2 shadow-[0_24px_60px_rgba(30,41,59,0.12)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F3EFE7]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDivision.image}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeDivision.image}
                    alt={`${activeDivision.label} operations in India`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E293B]/65 via-transparent to-transparent" />

              {/* Floating Translucent Information Panel */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/40 bg-white/92 p-4 shadow-lg backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A68A56]">
                    {activeDivision.label}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#1E293B]">
                    <a
                      href="tel:+919001730118"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#A68A56]"
                    >
                      <Phone size={12} className="text-[#C5A875]" />
                      +91 9001730118
                    </a>
                    <a
                      href="tel:+919602051181"
                      className="transition-colors hover:text-[#A68A56]"
                    >
                      +91 9602051181
                    </a>
                  </div>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-[#475569] sm:text-sm">
                  {activeDivision.summary}
                </p>
                <Link
                  href={activeDivision.href}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1E293B] transition-colors hover:text-[#A68A56]"
                >
                  Explore {activeDivision.label}
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Interactive Glossy Feature Strip + Scroll Indicator */}
      <div className="relative z-10 border-t border-[#E8DCC4] bg-white/95 backdrop-blur-md">
        <div className="container-shell grid gap-4 py-4 sm:grid-cols-3 sm:gap-6 sm:py-5">
          {heroFeatures.map((item) => {
            const Icon = item.icon;
            const isActive = activeIndex === item.divisionIndex;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(item.divisionIndex)}
                className={`group flex items-center gap-3.5 rounded-xl p-2 -m-2 text-left transition-colors duration-500 ${
                  isActive ? "bg-[#F3EFE7]" : "hover:bg-[#FAF9F6]"
                }`}
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#E8DCC4] bg-[#FAF9F6] text-[#C5A875] transition-transform duration-500 group-hover:scale-105">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1E293B] transition-colors group-hover:text-[#A68A56]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#64748B]">{item.subtitle}</p>
                </div>
              </button>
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
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64748B] transition-colors hover:text-[#1E293B]"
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
