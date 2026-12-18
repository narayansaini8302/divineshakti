import Hero from "@/components/home/Hero";
import BusinessDivisions from "@/components/home/BusinessDivisions";
import AboutPreview from "@/components/home/AboutPreview";
import IndustriesSection from "@/components/home/IndustriesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import WorkingProcess from "@/components/home/WorkingProcess";
import GalleryPreview from "@/components/home/GalleryPreview";
import Statistics from "@/components/home/Statistics";
import OurClients from "@/components/home/OurClients";
import HomeCTA from "@/components/home/HomeCTA";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "DivineShakti | Workforce, Facility, Material Supply & Forklift Solutions",
  description:
    "Divine Shakti Labour Solution Pvt. Limited delivers dependable manpower staffing, facility management, bulk material supply, trading & procurement, and forklift rental & repair across India.",
  path: "/",
  image: "/images/manpower/about-divineshakti-team.jpg",
  keywords: ["labour contractor India", "industrial manpower provider"],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BusinessDivisions />
      <AboutPreview />
      <IndustriesSection />
      <WhyChooseUs />
      <WorkingProcess />
      <GalleryPreview />
      <Statistics />
      <OurClients />
      <HomeCTA />
    </>
  );
}
