import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#C5A875]/30 bg-gradient-to-b from-[#1E293B] to-[#0F172A] text-[#CBD5E1]">
      <div className="container-shell grid gap-8 py-10 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1fr] lg:gap-10 lg:py-16">
        {/* Brand Introduction */}
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-[72px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[#1E293B] ring-1 ring-[#C5A875]/40 shadow-sm sm:h-16 sm:w-24">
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
                Divine<span className="text-[#C5A875]">Shakti</span>
              </p>
              <p className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#E8DCC4] sm:text-[10px]">
                Divine Shakti Labour Solution Pvt. Limited
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-xs leading-6 text-[#CBD5E1] sm:mt-5 sm:text-sm sm:leading-7">
            Dependable workforce, facility management, material supply, bulk procurement, and forklift service solutions built for Indian industrial and commercial operations.
          </p>
          <div className="mt-4 flex items-center gap-2.5 sm:mt-6 sm:gap-3">
            <a
              href="https://wa.me/919001730118"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp +91 9001730118"
              title="WhatsApp: +91 9001730118"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#334155] bg-[#334155]/50 text-[#E8DCC4] transition-all duration-300 hover:border-[#C5A875] hover:bg-[#C5A875] hover:text-[#1E293B] sm:h-9 sm:w-9"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12.04 2a9.9 9.9 0 0 0-8.44 15.1L2 22l5.05-1.56A9.93 9.93 0 0 0 12.04 22c5.48 0 9.94-4.46 9.94-9.95A9.95 9.95 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5-4.44-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.72-.16 1.4Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/prem.forsure?cnvx=MWZsMjBvbHUyN3Z1eg=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#334155] bg-[#334155]/50 text-[#E8DCC4] transition-all duration-300 hover:border-[#C5A875] hover:bg-[#C5A875] hover:text-[#1E293B] sm:h-9 sm:w-9"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/18n6gxszSF/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#334155] bg-[#334155]/50 text-[#E8DCC4] transition-all duration-300 hover:border-[#C5A875] hover:bg-[#C5A875] hover:text-[#1E293B] sm:h-9 sm:w-9"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </a>
            <a
              href="https://www.justdial.com/Jaipur/Divine-Shakti-Labour-Solutions-Pvt-Ltd-Near-Jecrc-University-Vidhani/0141PX141-X141-251202121151-D9X8_BZDET"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Justdial"
              title="Justdial"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#334155] bg-[#334155]/50 text-[11px] font-extrabold tracking-tight text-[#E8DCC4] transition-all duration-300 hover:border-[#C5A875] hover:bg-[#C5A875] hover:text-[#1E293B] sm:h-9 sm:w-9"
            >
              Jd
            </a>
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
                <Link key={href} href={href} className="transition-colors hover:text-[#C5A875]">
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
                <Link key={href} href={href} className="transition-colors hover:text-[#C5A875]">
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
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#C5A875]" />
              <span>Jaipur, Rajasthan, India — 303905</span>
            </div>
            <div className="flex gap-2.5 sm:gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-[#C5A875]" />
              <div className="flex flex-col gap-1">
                <a
                  href="tel:+919001730118"
                  className="transition-colors hover:text-[#C5A875]"
                >
                  +91 9001730118
                </a>
                <a
                  href="tel:+919602051181"
                  className="transition-colors hover:text-[#C5A875]"
                >
                  +91 9602051181
                </a>
              </div>
            </div>
            <div className="flex gap-2.5 sm:gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-[#C5A875]" />
              <a
                href="mailto:contact@divineshakti.co.in"
                className="transition-colors hover:text-[#C5A875]"
              >
                contact@divineshakti.co.in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#334155]">
        <div className="container-shell flex flex-col items-center justify-between gap-2.5 py-4 text-center text-[11px] text-[#94A3B8] sm:flex-row sm:py-5 sm:text-left sm:text-xs">
          <p>© 2026 Divine Shakti Labour Solution Pvt. Limited. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#C5A875]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#C5A875]">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer" className="transition-colors hover:text-[#C5A875]">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
