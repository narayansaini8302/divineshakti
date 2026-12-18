import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-[#2A020C] py-20 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 88% 20%, rgba(253, 164, 175,0.35), transparent 45%)",
        }}
      />
      <Container>
        <div className="gloss-panel-dark relative z-10 flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#FDA4AF]/30 p-8 backdrop-blur-md sm:p-12 lg:flex-row lg:items-center">
          <div>
            <div className="mb-4 h-[3px] w-12 bg-[#C5A253]" />
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Let&apos;s Build a Stronger Business Together.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#FCE7EC]">
              Connect with DivineShakti to discuss your workforce, facility, procurement or industrial service requirements.
            </p>
          </div>
          <div className="flex flex-col gap-3.5 sm:flex-row">
            <Button href="/request-quote">
              Request a Quote
              <ArrowRight size={16} />
            </Button>
            <Button href="/contact" variant="outline">
              Contact Our Team
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
