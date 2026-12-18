import ServicePage from "@/components/services/ServicePage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Facility Management Services",
  description:
    "Commercial housekeeping, industrial cleaning, office upkeep, electrical, plumbing, and property maintenance services.",
  path: "/facility-management",
  image: "/images/facility-management/facility-management-team.jpg",
  keywords: ["facility management services", "commercial housekeeping", "industrial cleaning"],
});

export default function FacilityManagementPage() {
  return (
    <ServicePage
      eyebrow="Facility Operations"
      title="Facility Management Services"
      description="Integrated housekeeping, industrial cleaning, and technical building maintenance that keep workplaces clean, safe, and productive."
      image="/images/facility-management/facility-management-team.jpg"
      imageAlt="DivineShakti facility management, security, maintenance, and operations team"
      categories={[
        "Commercial housekeeping",
        "Industrial cleaning",
        "Office cleaning",
        "Building maintenance",
        "Property maintenance",
        "Electrical maintenance",
        "Plumbing maintenance",
        "Facility operations support",
      ]}
      benefits={[
        "Hygienic, audit-ready commercial and plant environments",
        "Consistent daily, weekly, and preventive routines",
        "Coordinated electrical and plumbing upkeep",
        "Scheduled and on-call maintenance responsiveness",
        "Scalable staffing and consumables alignment",
      ]}
      process={[
        "Site walkthrough & facility assessment",
        "Cleaning & maintenance schedule planning",
        "Trained staff & equipment allocation",
        "Routine execution & supervisor checks",
        "Quality monitoring & client feedback",
      ]}
      industries={[
        "Corporate Offices",
        "Healthcare",
        "Hospitality",
        "Educational Institutions",
        "Manufacturing",
        "Industrial Facilities",
        "Commercial Properties",
      ]}
      cta="Looking for reliable facility management?"
    />
  );
}
