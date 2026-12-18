export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden bg-[#2A020C] py-16 text-white sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(253, 164, 175,0.28), transparent 45%), linear-gradient(to right, rgba(252, 231, 236,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(252, 231, 236,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 44px 44px, 44px 44px",
        }}
      />
      <div className="container-shell relative z-10">
        <p className="mb-3 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#FDA4AF]">
          <span className="h-px w-7 bg-[#C5A253]" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#FCE7EC] sm:text-lg sm:leading-8">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
