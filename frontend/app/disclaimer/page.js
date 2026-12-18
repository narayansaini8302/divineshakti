import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Disclaimer",
  description:
    "Official website disclaimer for Divine Shakti Labour Solution Pvt. Limited regarding service information and official communication channels.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" />
      <section className="section-pad">
        <Container>
          <div className="max-w-3xl space-y-5 leading-7 text-[var(--text)]">
            <p>
              Website content is intended for general informational purposes. Service availability, specifications, and schedules are subject to final written confirmation.
            </p>
            <p>
              External references and contact details must be verified through approved DivineShakti company channels before relying on them for commercial decisions.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
