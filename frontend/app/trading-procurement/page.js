import ServicePage from "@/components/services/ServicePage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Trading & Procurement",
  description:
    "Wholesale trading, bulk procurement, vendor sourcing, institutional purchasing, and supply chain coordination.",
  path: "/trading-procurement",
  image: "/images/material-supply/trading-procurement-logistics.jpg",
  keywords: ["bulk procurement India", "wholesale trading", "vendor sourcing"],
});

export default function TradingProcurementPage() {
  return (
    <ServicePage
      eyebrow="Procurement Services"
      title="Trading & Procurement"
      description="Structured wholesale trading, vendor sourcing, and bulk procurement coordination for industrial goods and institutional requirements."
      image="/images/material-supply/trading-procurement-logistics.jpg"
      imageAlt="Container yard, logistics fleet, and supply chain procurement operations"
      categories={[
        "Wholesale trading",
        "Bulk procurement",
        "Industrial goods",
        "General merchandise",
        "Vendor sourcing",
        "Institutional purchasing",
        "Distribution support",
        "Supply chain coordination",
      ]}
      benefits={[
        "Single-point coordination for multi-vendor purchases",
        "Structured specification and quotation comparison",
        "Bulk volume planning and cost-conscious sourcing",
        "Streamlined documentation and dispatch tracking",
        "Reliable continuity for recurring industrial needs",
      ]}
      process={[
        "Requirement & technical specification review",
        "Qualified vendor & source identification",
        "Commercial quotation & purchase planning",
        "Order coordination & quality checks",
        "Delivery tracking & post-delivery support",
      ]}
      industries={[
        "Manufacturing",
        "Construction",
        "Warehousing",
        "Logistics",
        "Corporate Offices",
        "Educational Institutions",
        "Industrial Operations",
      ]}
      cta="Planning a bulk procurement requirement?"
    />
  );
}
