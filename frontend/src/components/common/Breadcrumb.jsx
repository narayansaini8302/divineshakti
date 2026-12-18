import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb({ items = [], dark = false }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium">
      <Link
        href="/"
        className={`inline-flex items-center gap-1 transition-colors ${
          dark ? "text-[#CCFBF1] hover:text-white" : "text-[var(--text)] hover:text-[var(--primary)]"
        }`}
      >
        <Home size={13} />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight size={13} className={dark ? "text-[#2DD4BF]/70" : "text-slate-400"} />
            {isLast || !item.href ? (
              <span className={dark ? "font-semibold text-white" : "font-semibold text-[var(--heading)]"}>
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className={`transition-colors ${
                  dark ? "text-[#CCFBF1] hover:text-white" : "text-[var(--text)] hover:text-[var(--primary)]"
                }`}
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
