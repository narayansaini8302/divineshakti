import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "" }) {
  const styles =
    variant === "outline"
      ? "border border-white/55 bg-white/[0.08] text-white backdrop-blur-sm hover:border-[#FDA4AF] hover:bg-white/15"
      : variant === "teal"
        ? "border border-[#C5A253]/55 bg-[#4A0416] text-[#FCE7EC] hover:border-[#E8D5A3] hover:bg-[#5C071B]"
        : variant === "gold"
          ? "border border-[#E8D5A3]/70 bg-gradient-to-b from-[#D6B66D] via-[#C5A253] to-[#A8873D] text-[#0F172A] hover:brightness-105"
          : "border border-[#A31637]/60 bg-gradient-to-b from-[#9F1239] via-[#7A0E28] to-[#5C071B] text-white hover:from-[#BE123C] hover:to-[#4A0416]";

  return (
    <Link
      href={href}
      className={`btn-glow group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
