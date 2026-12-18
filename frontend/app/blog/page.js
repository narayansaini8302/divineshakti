import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import HomeCTA from "@/components/home/HomeCTA";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Industry Insights & Operational Guides",
  description:
    "Practical B2B guides on Indian industrial manpower planning, preventive forklift maintenance, bulk material procurement, and facility hygiene standards.",
  path: "/blog",
  keywords: ["industrial operations guides", "forklift maintenance guide", "manpower planning"],
});

const guides = [
  {
    slug: "manpower-planning-indian-manufacturing",
    category: "Manpower & Staffing",
    readTime: "4 min read",
    title: "Structuring Contract & Skilled Manpower for Multi-Shift Indian Plants",
    image: "/images/manpower/mumbai-factory-workers.jpg",
    summary:
      "How manufacturing and warehousing units align skilled operators, helpers, and supervisory shifts to minimize absenteeism and maintain steady production output.",
    points: [
      "Define clear role profiles separating skilled operators from general material-handling helpers.",
      "Plan buffer staffing ahead of seasonal production peaks and festival turnarounds.",
      "Establish single-point shift attendance coordination and safety orientation before floor deployment.",
    ],
    href: "/manpower-staffing",
  },
  {
    slug: "preventive-forklift-maintenance-guide",
    category: "Forklift Services",
    readTime: "5 min read",
    title: "Preventive Forklift Maintenance: Reducing Unexpected Warehouse Downtime",
    image: "/images/forklift/warehouse-forklift.jpg",
    summary:
      "Routine hydraulic, engine, and cooling checks keep diesel forklifts safe, compliant, and productive in high-throughput Indian godowns.",
    points: [
      "Inspect hydraulic hoses, mast chains, and fork tines before every shift.",
      "Follow disciplined engine oil, filter, and cooling system checks for diesel warehouse fleets.",
      "Schedule periodic preventive servicing to catch wear before costly breakdown repairs occur.",
    ],
    href: "/forklift-services",
  },
  {
    slug: "bulk-material-procurement-coordination",
    category: "Material & Procurement",
    readTime: "4 min read",
    title: "Consolidating Bulk Food, Hygiene & Industrial Consumables Procurement",
    image: "/images/material-supply/india-rice-grains.jpg",
    summary:
      "Why factories, hospitals, and institutions benefit from coordinating groceries, cleaning chemicals, stationery, and safety gear through a unified supply partner.",
    points: [
      "Standardize recurring monthly indents for grains, sanitation chemicals, and PPE.",
      "Verify batch quality and pack weights prior to dispatch to avoid receiving delays.",
      "Pair scheduled deliveries with buffer stock planning for uninterrupted site operations.",
    ],
    href: "/material-supply",
  },
  {
    slug: "industrial-facility-hygiene-standards",
    category: "Facility Management",
    readTime: "4 min read",
    title: "Maintaining Audit-Ready Housekeeping & Utility Upkeep in Commercial Sites",
    image: "/images/facility-management/mumbai-industrial-facility.jpg",
    summary:
      "Integrating daily commercial housekeeping with electrical and plumbing maintenance creates safer, cleaner, and more efficient workplaces.",
    points: [
      "Separate high-traffic common area schedules from specialized industrial bay cleaning.",
      "Track electrical and plumbing preventive checks alongside daily housekeeping checklists.",
      "Use appropriate, surface-safe cleaning chemicals and documented supervisor walkthroughs.",
    ],
    href: "/facility-management",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Industry Insights"
        title="Operational Guides & Industry Best Practices"
        text="Practical perspectives on Indian workforce planning, facility operations, bulk procurement, and forklift fleet reliability."
        breadcrumbs={[{ label: "Industry Insights" }]}
      />
      <section className="section-pad">
        <Container>
          <SectionHeading
            centered
            eyebrow="Knowledge Hub"
            title="Guides for Industrial & Commercial Teams"
            text="Actionable checklists and operational frameworks across our five service divisions."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {guides.map((guide, idx) => (
              <Reveal key={guide.slug} delay={idx * 0.05}>
                <article className="gloss-panel group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DCC4] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C5A875]">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={guide.image}
                      alt={guide.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold text-white">
                      <span className="rounded-full bg-[var(--primary)] px-3 py-1">
                        {guide.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/60 px-3 py-1 backdrop-blur-sm">
                        <Clock size={12} />
                        {guide.readTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="text-xl font-extrabold leading-snug text-[var(--heading)]">
                      {guide.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[var(--text)]">{guide.summary}</p>
                    <ul className="mt-5 flex-1 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                      {guide.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[var(--heading)]"
                        >
                          <BookOpen size={15} className="mt-1 shrink-0 text-[var(--primary)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Link
                        href={guide.href}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline"
                      >
                        Explore {guide.category}
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <HomeCTA />
    </>
  );
}
