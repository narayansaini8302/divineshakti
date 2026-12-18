import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Divine Shakti Labour Solution Pvt. Limited covering enquiry, quotation, and recruitment data handling.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="section-pad">
        <Container>
          <div className="max-w-3xl space-y-5 leading-7 text-[var(--text)]">
            <p>
              Divine Shakti Labour Solution Pvt. Limited respects the privacy of visitors, business partners, and job applicants. Information submitted through this website is used solely to respond to enquiries, prepare service quotations, and evaluate career applications.
            </p>
            <p>
              Business contact details and applicant resumes are processed only for legitimate operational, communication, and recruitment purposes, and are never sold or shared with unauthorized third parties.
            </p>
            <p>
              Website operators may update this policy to reflect the company&apos;s approved data handling, storage, and retention practices as needed.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
