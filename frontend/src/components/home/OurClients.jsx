import { Building2, PackageCheck, Truck, Users } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import MotionCard from "@/components/common/MotionCard";

const clients = [
  {
    name: "Red Global Pvt. Limited",
    service: "Manpower Services",
    description:
      "Providing dependable skilled and general manpower solutions aligned with operational shifts and site requirements.",
    icon: Users,
  },
  {
    name: "Rashmi Food Pvt. Limited",
    service: "Foods & Related Items",
    description:
      "Supplying bulk food grains, provisions, and related food-grade items with consistent quality and timely coordination.",
    icon: PackageCheck,
  },
  {
    name: "KSH Logistics Pvt. Limited",
    service: "Labour Services",
    description:
      "Deploying reliable loading, material handling, and warehouse labour teams to support smooth logistics operations.",
    icon: Truck,
  },
];

export default function OurClients() {
  return (
    <section className="section-pad bg-[#FAF9F6] text-[#1E293B]">
      <Container>
        <SectionHeading
          centered
          eyebrow="Our Clients"
          title="Trusted by Growing Industrial &amp; Commercial Partners"
          text="Long-term service relationships built on dependable execution across manpower, food supply, and logistics labour."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {clients.map((client, idx) => {
            const Icon = client.icon;
            return (
              <Reveal key={client.name} delay={idx * 0.06}>
                <MotionCard y={-5}>
                  <div className="gloss-panel group flex h-full flex-col rounded-2xl border border-[#E8DCC4] bg-white p-7 transition-all duration-500 hover:border-[#C5A875]">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#E8DCC4] bg-[#F3EFE7] text-[#C5A875] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1E293B] group-hover:text-[#E8DCC4]">
                        <Icon size={22} />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC4] bg-[#FAF9F6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#A68A56]">
                        <Building2 size={12} />
                        Client Partner
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-extrabold text-[#1E293B]">
                      {client.name}
                    </h3>

                    <p className="mt-2 inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#C5A875]">
                      {client.service}
                    </p>

                    <div className="my-4 h-px w-10 bg-[#E8DCC4]" />

                    <p className="text-sm leading-6 text-[#64748B]">
                      {client.description}
                    </p>
                  </div>
                </MotionCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
