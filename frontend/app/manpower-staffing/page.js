import ServicePage from "@/components/services/ServicePage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Manpower & Staffing Solutions",
  description:
    "Skilled, unskilled, industrial, factory, security, housekeeping, and contract manpower staffing solutions across India.",
  path: "/manpower-staffing",
  image: "/images/manpower/manpower-staffing-team.jpg",
  keywords: ["manpower supply", "labour contractor", "contract staffing India"],
});

export default function ManpowerPage() {
  return (
    <ServicePage
      eyebrow="Workforce Solutions"
      title="Manpower & Staffing Solutions"
      description="Dependable skilled, semi-skilled, and general workforce support for Indian industrial, commercial, and administrative operations."
      image="/images/manpower/manpower-staffing-team.jpg"
      imageAlt="DivineShakti manpower and staffing team ready for workplace deployment"
      categories={[
        "Skilled manpower",
        "Unskilled manpower",
        "Industrial & factory workers",
        "Production operators",
        "Office & administrative staff",
        "Security personnel",
        "Housekeeping staff",
        "Contract staffing",
        "Temporary staffing",
        "Recruitment support",
      ]}
      benefits={[
        "Flexible workforce planning for seasonal and steady demand",
        "Structured screening and role-aligned deployment",
        "Organized coordination for multi-shift industrial sites",
        "Reduced administrative burden on internal HR teams",
        "Responsive supervision and ongoing communication",
      ]}
      process={[
        "Requirement discussion & role scoping",
        "Workforce planning & shift mapping",
        "Candidate sourcing & readiness checks",
        "Organized onboarding & site deployment",
        "Ongoing attendance & operational support",
      ]}
      industries={[
        "Manufacturing",
        "Warehousing",
        "Logistics",
        "Healthcare",
        "Hospitality",
        "Corporate Offices",
        "Industrial Facilities",
      ]}
      cta="Need dependable manpower support?"
    />
  );
}
