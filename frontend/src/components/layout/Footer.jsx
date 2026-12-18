import Link from "next/link";
import { Building2, Globe, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#2A020C_0%,#1B0108_100%)] text-[#CBD5E1] shadow-[inset_0_1px_0_rgba(252, 231, 236,0.12)]">
      <div className="container-shell grid gap-8 py-10 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1fr] lg:gap-10 lg:py-16">
        {/* Brand Introduction */}
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-[72px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[#66071F] ring-1 ring-white/15 shadow-sm sm:h-16 sm:w-24">
              <Image
                src="/logo/divine-shakti-logo.jpg"
                alt="Divine Shakti Labour Solution Pvt. Limited logo"
                width={1024}
                height={683}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                Divine<span className="text-[#C5A253]">Shakti</span>
              </p>
              <p className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FCE7EC] sm:text-[10px]">
                Divine Shakti Labour Solution Pvt. Limited
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-xs leading-6 text-[#CBD5E1] sm:mt-5 sm:text-sm sm:leading-7">
            Dependable workforce, facility management, material supply, bulk procurement, and forklift service solutions built for Indian industrial and commercial operations.
          </p>
          <div className="mt-4 flex items-center gap-2.5 sm:mt-6 sm:gap-3">
            <span
              aria-label="Corporate profile placeholder"
              title="LinkedIn (Available upon official verification)"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#4A0416] bg-[#4A0416]/50 text-[#FCE7EC] transition-all duration-300 hover:border-[#FDA4AF] hover:shadow-[0_0_16px_rgba(253, 164, 175,0.35)] sm:h-9 sm:w-9"
            >
              <Building2 size={15} />
            </span>
            <span
              aria-label="Corporate portal placeholder"
              title="Official social channels available on request"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#4A0416] bg-[#4A0416]/50 text-[#FCE7EC] transition-all duration-300 hover:border-[#FDA4AF] hover:shadow-[0_0_16px_rgba(253, 164, 175,0.35)] sm:h-9 sm:w-9"
            >
              <Globe size={15} />
            </span>
          </div>
        </div>

        {/* 2-Column Links Grid on Mobile, Unwrapped Columns on Desktop */}
        <div className="grid grid-cols-2 gap-6 lg:contents">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
              Quick Links
            </h3>
            <div className="mt-3.5 flex flex-col gap-2 text-xs text-[#CBD5E1] sm:mt-5 sm:gap-3 sm:text-sm">
              {[
                ["About Us", "/about"],
                ["Operations Gallery", "/gallery"],
                ["Industries", "/industries"],
                ["Our Process", "/our-process"],
                ["Capabilities", "/clients-projects"],
                ["Insights", "/blog"],
                ["Careers", "/careers"],
              ].map(([name, href]) => (
                <Link key={href} href={href} className="transition-colors hover:text-[#FDA4AF]">
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
              Divisions
            </h3>
            <div className="mt-3.5 flex flex-col gap-2 text-xs text-[#CBD5E1] sm:mt-5 sm:gap-3 sm:text-sm">
              {[
                ["Manpower & Staffing", "/manpower-staffing"],
                ["Facility Management", "/facility-management"],
                ["Material Supply", "/material-supply"],
                ["Procurement", "/trading-procurement"],
                ["Forklift Services", "/forklift-services"],
                ["Get a Quote", "/request-quote"],
                ["Contact Us", "/contact"],
              ].map(([name, href]) => (
                <Link key={href} href={href} className="transition-colors hover:text-[#FDA4AF]">
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
            Contact Details
          </h3>
          <div className="mt-3.5 grid gap-3 text-xs text-[#CBD5E1] sm:mt-5 sm:gap-4 sm:text-sm">
            <div className="flex gap-2.5 sm:gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#C5A253]" />
              <span>Jaipur, Rajasthan, India — 303905</span>
            </div>
            <div className="flex gap-2.5 sm:gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-[#C5A253]" />
              <a
                href="tel:+919001730121"
                className="transition-colors hover:text-[#FDA4AF]"
              >
                +91 9001730121
              </a>
            </div>
            <div className="flex gap-2.5 sm:gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-[#C5A253]" />
              <a
                href="mailto:contact@divineshakti.co.in"
                className="transition-colors hover:text-[#FDA4AF]"
              >
                contact@divineshakti.co.in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#4A0416]">
        <div className="container-shell flex flex-col items-center justify-between gap-2.5 py-4 text-center text-[11px] text-[#CBD5E1] sm:flex-row sm:py-5 sm:text-left sm:text-xs">
          <p>© 2026 Divine Shakti Labour Solution Pvt. Limited. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5">
            <Link href="/privacy-policy" className="hover:text-[#FDA4AF]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#FDA4AF]">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-[#FDA4AF]">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
