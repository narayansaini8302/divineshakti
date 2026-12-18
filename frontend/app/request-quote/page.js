import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import QuoteForm from "@/components/forms/QuoteForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Request a Quote",
  description:
    "Request a tailored B2B quote for DivineShakti manpower, facility management, material supply, procurement, or forklift rental and repair services.",
  path: "/request-quote",
  keywords: ["request manpower quote", "bulk procurement quote", "forklift rental quote"],
});
export default function Page(){return <><PageHero eyebrow="Request a Quote" title="Tell Us What Your Business Needs" text="Choose a service category and provide the relevant requirement details."/><section className="section-pad"><Container><div className="mx-auto max-w-4xl"><SectionHeading centered eyebrow="Quote Enquiry" title="Service Requirement Details" text="The additional fields adapt according to the selected business division."/><div className="mt-8"><QuoteForm/></div></div></Container></section></>}
