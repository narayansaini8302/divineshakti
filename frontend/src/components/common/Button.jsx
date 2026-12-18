import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "" }) {
  const styles =
    variant === "outline"
      ? "border border-white/60 bg-white/[0.08] text-white backdrop-blur-sm hover:border-[#2DD4BF] hover:bg-white hover:text-[#042F2E]"
      : variant === "teal"
        ? "border border-[#99F6E4] bg-gradient-to-b from-white to-[#F0FDFA] text-[#0F766E] hover:border-[#0F766E]"
        : variant === "gold"
          ? "border border-[#E8D5A3]/70 bg-gradient-to-b from-[#D6B66D] via-[#C5A253] to-[#A8873D] text-[#0F172A] hover:brightness-105"
          : "border border-[#14B8A6]/45 bg-gradient-to-b from-[#14B8A6] via-[#0F766E] to-[#115E59] text-white hover:from-[#14B8A6] hover:to-[#042F2E]";

  return (
    <Link
      href={href}
      className={`btn-glow group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
