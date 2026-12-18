import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import JobApplicationForm from "@/components/forms/JobApplicationForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Careers",
  description:
    "Explore career opportunities and submit a job application with your PDF resume to Divine Shakti Labour Solution Pvt. Limited.",
  path: "/careers",
  keywords: ["DivineShakti careers", "industrial jobs India", "facility operations jobs"],
});
export default function Page(){return <><PageHero eyebrow="Careers" title="Build Your Career with DivineShakti" text="We welcome applications from candidates interested in workforce, facility and industrial services."/><section className="section-pad"><Container><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><SectionHeading eyebrow="Join Our Network" title="Professional Opportunities" text="Job openings can include industrial workforce, facility operations, administration and coordination roles."/><div className="mt-7 space-y-4">{["Responsible work environment","Team-based operations","Experience across multiple business sectors","Opportunities for skill development"].map(v=><p key={v} className="border-l-3 border-[var(--accent)] pl-4 text-sm font-semibold text-[var(--heading)]">{v}</p>)}</div><div className="mt-8 rounded-lg bg-[var(--background)] p-5"><p className="text-sm font-bold text-[var(--heading)]">Current vacancies</p><p className="mt-2 text-sm">No active openings are published here. You can submit a general application for future consideration.</p></div></div><JobApplicationForm/></div></Container></section></>}
