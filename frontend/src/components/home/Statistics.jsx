import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";

const metrics = [
  { value: "5", label: "Business Divisions", note: "Integrated service verticals" },
  { value: "100%", label: "Requirement-Led", note: "Tailored scope & deployment" },
  { value: "24/7", label: "Enquiry Readiness", note: "Responsive business coordination" },
];

export default function Statistics() {
  return (
    <section className="bg-[#1E293B] py-10 text-white sm:py-12">
      <Container>
        <div className="grid gap-6 text-center sm:grid-cols-3">
          {metrics.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.05}>
              <div className="gloss-panel-dark rounded-xl border border-[#C5A875]/30 p-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#C5A875]">
                <p className="text-3xl font-extrabold tracking-tight text-[#C5A875] sm:text-4xl">
                  {item.value}
                </p>
                <div className="mx-auto my-2.5 h-0.5 w-8 bg-[#E8DCC4]/60" />
                <p className="text-sm font-bold text-white">{item.label}</p>
                <p className="mt-1 text-xs text-[#E8DCC4]/80">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-[#CBD5E1]">
          Operational capacity metrics reflect DivineShakti&apos;s structured service scope; client-specific figures are shared upon verification.
        </p>
      </Container>
    </section>
  );
}
