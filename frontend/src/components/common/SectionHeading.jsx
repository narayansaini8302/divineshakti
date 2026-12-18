export default function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FDA4AF]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div className={`gold-line my-5 ${centered ? "mx-auto" : ""}`} />
      {text && (
        <p className="text-base leading-7 text-[#FCE7EC]/90">
          {text}
        </p>
      )}
    </div>
  );
}
