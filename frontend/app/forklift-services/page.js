import ServicePage from "@/components/services/ServicePage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Forklift Rental & Repair Services",
  description:
    "Short-term and long-term diesel forklift rental plus breakdown repair, hydraulic, engine, and preventive maintenance services.",
  path: "/forklift-services",
  image: "/images/forklift/diesel-forklift-service.jpg",
  keywords: ["diesel forklift rental India", "forklift repair services", "warehouse equipment rental"],
});

export default function ForkliftServicesPage() {
  return (
    <ServicePage
      eyebrow="Equipment Solutions"
      title="Forklift Rental & Repair Services"
      description="Dependable forklift rental and responsive repair support for Indian warehouses, logistics hubs, and manufacturing operations."
      image="/images/forklift/diesel-forklift-service.jpg"
      imageAlt="Heavy-duty diesel forklift handling industrial containers"
      categories={[
        "Short-term diesel forklift rental",
        "Long-term diesel forklift rental",
        "Diesel forklift rental",
        "Warehouse equipment rental",
        "Breakdown repair",
        "Hydraulic system repair",
        "Engine & transmission service",
        "Spare parts replacement",
        "Preventive maintenance",
        "Equipment inspections",
      ]}
      subSections={[
        {
          id: "rental",
          eyebrow: "Division 05A",
          title: "Diesel Forklift Rental Solutions",
          description:
            "Flexible diesel forklift rental options tailored to warehouse peaks, project timelines, and ongoing material handling operations.",
          items: [
            "Short-term rental",
            "Long-term rental",
            "Diesel forklift rental",
            "Warehouse equipment rental",
            "Industrial equipment rental",
          ],
          ctaLabel: "Enquire for Forklift Rental",
        },
        {
          id: "repair",
          eyebrow: "Division 05B",
          title: "Forklift Repair & Maintenance",
          description:
            "Prompt diagnostic, breakdown repair, and scheduled preventive maintenance to minimize equipment downtime.",
          items: [
            "Breakdown repair",
            "Hydraulic system repair",
            "Engine & fuel system service",
            "Spare parts replacement",
            "Preventive maintenance & inspections",
          ],
          ctaLabel: "Book Forklift Repair",
        },
      ]}
      benefits={[
        "Flexible rental terms aligned with project duration",
        "Responsive breakdown diagnostics and repair turnaround",
        "Preventive maintenance to reduce operational downtime",
        "Structured equipment inspection and safety checks",
        "Dedicated rental and repair enquiry coordination",
      ]}
      process={[
        "Requirement or equipment issue assessment",
        "Equipment selection & schedule planning",
        "Technical inspection & preparation",
        "Deployment or on-site repair execution",
        "Ongoing maintenance & follow-up support",
      ]}
      industries={[
        "Warehousing",
        "Logistics",
        "Manufacturing",
        "Construction",
        "Industrial Facilities",
        "Distribution Operations",
      ]}
      cta="Need forklift rental or repair support?"
    />
  );
}
