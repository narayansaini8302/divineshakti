import ServicePage from "@/components/services/ServicePage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Material & General Supply",
  description:
    "Bulk supply of food grains, groceries, cleaning chemicals, hygiene products, office stationery, safety gear, and industrial consumables.",
  path: "/material-supply",
  image: "/images/material-supply/material-general-supply.jpg",
  keywords: ["bulk material supply", "institutional food grain supply", "safety PPE supplier"],
});

export default function MaterialSupplyPage() {
  return (
    <ServicePage
      eyebrow="Supply Solutions"
      title="Material & General Supply"
      description="Coordinated sourcing and bulk delivery of food provisions, facility hygiene supplies, office stationery, and industrial consumables."
      image="/images/material-supply/material-general-supply.jpg"
      imageAlt="Fresh produce and bulk food supply for Material and General Supply"
      categories={[
        "Rice, wheat & flour",
        "Pulses & food grains",
        "Packaged food & groceries",
        "Cleaning chemicals & materials",
        "Hygiene & sanitation products",
        "Office stationery",
        "Safety equipment (PPE)",
        "Industrial consumables",
        "Packaging materials",
        "General merchandise",
      ]}
      benefits={[
        "Consolidated bulk supply across multiple categories",
        "Institutional procurement and canteen supply readiness",
        "Consistent quality and quantity verification",
        "Scheduled dispatch and delivery coordination",
        "Flexible recurring or one-time order planning",
      ]}
      process={[
        "Requirement & specification collection",
        "Product sourcing & vendor verification",
        "Quotation & schedule confirmation",
        "Quality & quantity pre-dispatch review",
        "Timely delivery & replenishment support",
      ]}
      industries={[
        "Hospitals",
        "Hotels & Hospitality",
        "Corporate Offices",
        "Manufacturing Plants",
        "Educational Institutions",
        "Warehouses",
        "Institutional Canteens",
      ]}
      cta="Need materials sourced and delivered?"
    />
  );
}
