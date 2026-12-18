import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-12 text-[#1E293B] sm:py-14">
      <Container>
        <div className="gloss-panel-dark relative z-10 flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#C5A875]/35 p-8 text-white backdrop-blur-md sm:p-12 lg:flex-row lg:items-center">
          <div>
            <div className="mb-4 h-[3px] w-12 bg-[#C5A875]" />
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Let&apos;s Build a Stronger Business Together.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#E8DCC4]">
              Connect with DivineShakti to discuss your workforce, facility, procurement or industrial service requirements.
            </p>
          </div>
          <div className="flex flex-col gap-3.5 sm:flex-row">
            <Button href="/request-quote" variant="gold">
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
