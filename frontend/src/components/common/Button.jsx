import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "" }) {
  const styles =
    variant === "outline"
      ? "border border-[#334155]/30 bg-white/90 text-[#1E293B] backdrop-blur-sm hover:border-[#C5A875] hover:bg-[#FAF9F6]"
      : variant === "teal"
        ? "border border-[#E8DCC4] bg-[#F3EFE7] text-[#1E293B] hover:border-[#C5A875] hover:bg-[#E8DCC4]/60"
        : variant === "gold"
          ? "border border-[#C5A875] bg-gradient-to-r from-[#C5A875] to-[#E8DCC4] text-[#1E293B] hover:brightness-105"
          : "border border-[#1E293B] bg-gradient-to-b from-[#334155] to-[#1E293B] text-white hover:from-[#1E293B] hover:to-[#0F172A]";

  return (
    <Link
      href={href}
      className={`btn-glow group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
