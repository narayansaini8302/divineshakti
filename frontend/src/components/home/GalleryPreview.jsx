import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";
import { galleryItems } from "@/data/gallery";

export default function GalleryPreview() {
  const featured = galleryItems.slice(0, 6);

  return (
    <section className="section-pad bg-white text-[#1E293B]">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Operations Gallery"
            title="Indian Workforce & Industrial Environments"
            text="Authentic scenes representing our service divisions across manufacturing, facility upkeep, material supply, and warehouse logistics in India."
          />
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#E8DCC4] bg-[#FAF9F6] px-5 py-3 text-sm font-bold text-[#1E293B] transition hover:-translate-y-0.5 hover:border-[#C5A875] hover:bg-[#F3EFE7]"
          >
            View Full Gallery
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <MotionCard y={-6}>
                <Link
                  href="/gallery"
                  className="glow-card group relative block aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#E8DCC4] bg-[#1E293B] hover:border-[#C5A875]"
                >
                <Image
                  src={item.src}
                  alt={`${item.title} in ${item.location}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <MapPin size={11} className="text-[var(--accent)]" />
                  {item.location}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--light-teal)]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                </div>
              </Link>
              </MotionCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
