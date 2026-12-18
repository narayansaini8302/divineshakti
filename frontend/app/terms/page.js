import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website usage, service enquiries, and quotation requests for Divine Shakti Labour Solution Pvt. Limited.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <section className="section-pad">
        <Container>
          <div className="max-w-3xl space-y-5 leading-7 text-[var(--text)]">
            <p>
              The information on this website is provided for general business awareness and is subject to confirmation through direct communication with authorized representatives of Divine Shakti Labour Solution Pvt. Limited.
            </p>
            <p>
              Submitting an enquiry or quote request does not constitute a binding contract or guarantee of service availability, pricing, or delivery timelines.
            </p>
            <p>
              Specific service scope, commercial terms, and contractual obligations must be agreed separately in writing by authorized parties.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
