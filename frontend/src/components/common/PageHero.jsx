export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden border-b border-[#E8DCC4] bg-gradient-to-br from-[#FAF9F6] via-[#FFFFFF] to-[#F3EFE7] py-12 text-[#1E293B] sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(197, 168, 117, 0.16), transparent 45%), radial-gradient(circle at 12% 85%, rgba(232, 220, 196, 0.35), transparent 45%)",
        }}
      />
      <div className="container-shell relative z-10">
        <p className="mb-3 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#A68A56]">
          <span className="h-px w-7 bg-[#C5A875]" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1E293B] sm:text-5xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#64748B] sm:text-lg sm:leading-8">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
