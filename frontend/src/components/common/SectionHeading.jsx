export default function SectionHeading({ eyebrow, title, text, centered = false, light = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${
            light ? "text-[#2DD4BF]" : "text-[var(--primary)]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[var(--heading)]"
        }`}
      >
        {title}
      </h2>
      <div className={`gold-line my-5 ${centered ? "mx-auto" : ""}`} />
      {text && (
        <p className={`text-base leading-7 ${light ? "text-[#CCFBF1]" : "text-[var(--text)]"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
