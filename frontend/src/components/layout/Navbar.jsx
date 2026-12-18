"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "All Business Divisions", href: "/services" },
      { label: "Manpower & Staffing", href: "/manpower-staffing" },
      { label: "Facility Management", href: "/facility-management" },
      { label: "Material & General Supply", href: "/material-supply" },
      { label: "Trading & Procurement", href: "/trading-procurement" },
      { label: "Forklift Rental & Repair", href: "/forklift-services" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Gallery", href: "/gallery" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [desktopOpen, setDesktopOpen] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (item) =>
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href ||
        item.dropdown?.some((sub) => pathname === sub.href.split("#")[0]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/85 backdrop-blur-md transition-all duration-500 ${
          scrolled
            ? "shadow-[inset_0_-1px_0_rgba(226,232,240,0.9),0_12px_34px_rgba(4,47,46,0.09)]"
            : "shadow-[inset_0_-1px_0_rgba(226,232,240,0.65)]"
        }`}
      >
        <div
          className={`container-shell flex items-center justify-between gap-2.5 sm:gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-16 lg:h-20"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
            aria-label="DivineShakti home"
          >
            <div className="relative grid h-9 w-[54px] shrink-0 place-items-center overflow-hidden rounded-md bg-[#66071F] ring-1 ring-[#66071F]/25 shadow-xs sm:h-10 sm:w-[62px]">
              <Image
                src="/logo/divine-shakti-logo.jpg"
                alt="Divine Shakti Labour Solution Pvt. Limited logo"
                width={1024}
                height={683}
                priority
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-[15px] font-extrabold tracking-tight text-[#1E293B] sm:text-[16px]">
                Divine<span className="text-[#0F766E]">Shakti</span>
              </span>
              <span className="mt-1 truncate text-[8px] font-semibold uppercase tracking-[0.12em] text-[#64748B] sm:text-[8.5px] sm:tracking-[0.14em]">
                Divine Shakti Labour Solution Pvt. Limited
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => {
              const active = isActive(item);
              const isDesktopOpen = desktopOpen === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setDesktopOpen(item.label)}
                  onMouseLeave={() => item.dropdown && setDesktopOpen(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setDesktopOpen(null)}
                    className={`relative flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                      active
                        ? "bg-[#CCFBF1]/70 text-[#0F766E]"
                        : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F766E]"
                    }`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        size={14}
                        className={`opacity-70 transition-transform duration-200 ${
                          isDesktopOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>

                  {item.dropdown && (
                    <div
                      className={`absolute left-0 top-full w-64 pt-2.5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isDesktopOpen
                          ? "visible pointer-events-auto translate-y-0 opacity-100"
                          : "invisible pointer-events-none translate-y-2 opacity-0"
                      }`}
                    >
                      <div className="rounded-xl border border-white/80 bg-white/95 p-1.5 shadow-[0_20px_50px_rgba(4,47,46,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-lg">
                        {item.dropdown.map((sub) => {
                          const subActive = pathname === sub.href.split("#")[0];
                          return (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setDesktopOpen(null)}
                              className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                                subActive
                                  ? "bg-[#CCFBF1] text-[#0F766E]"
                                  : "text-[#1E293B] hover:bg-[#F0FDFA] hover:text-[#0F766E]"
                              }`}
                            >
                              <span>{sub.label}</span>
                              <ArrowRight size={13} className="opacity-40" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/request-quote"
              className="btn-glow hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#14B8A6]/45 bg-gradient-to-b from-[#14B8A6] via-[#0F766E] to-[#115E59] px-4 py-2.5 text-[13px] font-bold text-white hover:-translate-y-0.5 sm:inline-flex"
            >
              Get a Quote
              <ArrowRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-md border border-[#E2E8F0] bg-white text-[#1E293B] transition-colors hover:bg-[#F8FAFC] lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Slide-Over Mobile Drawer */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-[88vw] max-w-[340px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E8F0] px-4 sm:px-5">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
            <div className="grid h-10 w-[60px] shrink-0 place-items-center overflow-hidden rounded-md bg-[#66071F] ring-1 ring-[#66071F]/25">
              <Image
                src="/logo/divine-shakti-logo.jpg"
                alt="Divine Shakti Labour Solution Pvt. Limited logo"
                width={1024}
                height={683}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-none">
              <span className="block text-[15px] font-extrabold tracking-tight text-[#1E293B]">
                Divine<span className="text-[#0F766E]">Shakti</span>
              </span>
              <span className="mt-1 block text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                Divine Shakti Labour Solution Pvt. Limited
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-md border border-[#E2E8F0] text-[#1E293B]"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <div className="space-y-1">
            {navigation.map((item) => {
              const active = isActive(item);
              const expanded = openDropdown === item.label;
              return (
                <div key={item.label} className="rounded-lg">
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex-1 rounded-lg px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                        active
                          ? "bg-[#CCFBF1]/70 text-[#0F766E]"
                          : "text-[#1E293B] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.dropdown && (
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="ml-1 grid h-10 w-10 place-items-center rounded-lg text-[#1E293B] hover:bg-[#F8FAFC]"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${
                            expanded ? "rotate-180 text-[#0F766E]" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.dropdown && (
                    <div
                      className={`grid transition-all duration-200 ease-out ${
                        expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-[#CCFBF1] pl-3 pb-2">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setOpen(false)}
                              className="block rounded-lg px-3 py-2 text-[14px] font-medium text-[#64748B] hover:bg-[#F0FDFA] hover:text-[#0F766E]"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="shrink-0 space-y-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-center rounded-lg border border-[#0F766E]/30 bg-white px-5 py-3 text-center text-sm font-bold text-[#0F766E] transition-colors hover:bg-[#F0FDFA]"
          >
            Contact Us
          </Link>
          <Link
            href="/request-quote"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-center text-sm font-bold text-white shadow-sm hover:bg-[#115E59]"
          >
            Get a Quote
            <ArrowRight size={15} />
          </Link>
        </div>
      </aside>

      {/* Spacer for Fixed Header */}
      <div className={`transition-all duration-300 ${scrolled ? "h-16" : "h-16 lg:h-20"}`} />
    </>
  );
}
