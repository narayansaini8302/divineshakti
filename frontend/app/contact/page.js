import PageHero from "@/components/common/PageHero";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Divine Shakti Labour Solution Pvt. Limited in Jaipur, Rajasthan (303905) at +91 9001730121 or contact@divineshakti.co.in for manpower, facility, supply, procurement, and diesel forklift services.",
  path: "/contact",
  keywords: [
    "contact DivineShakti",
    "Jaipur manpower agency",
    "Rajasthan labour contractor",
    "diesel forklift service Jaipur",
  ],
});

const contactItems = [
  {
    icon: MapPin,
    title: "Office Location",
    value: "Jaipur, Rajasthan, India – 303905",
    href: null,
  },
  {
    icon: Phone,
    title: "Mobile Number",
    value: "+91 9001730121",
    href: "tel:+919001730121",
  },
  {
    icon: Mail,
    title: "Official Email",
    value: "contact@divineshakti.co.in",
    href: "mailto:contact@divineshakti.co.in",
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Monday – Saturday, 9:00 AM – 6:00 PM IST",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Start a Business Conversation"
        text="Reach out to Divine Shakti Labour Solution Pvt. Limited for workforce, facility management, material supply, procurement, or diesel forklift support."
      />
      <section className="section-pad bg-[#F8FAFC]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeading
                eyebrow="Get in Touch"
                title="Business Enquiries"
                text="Connect directly with our Jaipur office by phone, email, or the enquiry form."
              />

              <div className="mt-7 space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="gloss-panel flex items-start gap-4 rounded-xl border border-white/80 p-4"
                    >
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#CCFBF1] text-[#0F766E]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1E293B]">{item.title}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 inline-block text-sm font-semibold text-[#0F766E] transition-colors hover:text-[#115E59]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm text-[#64748B]">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="gloss-panel mt-7 overflow-hidden rounded-xl border border-white/80">
                <iframe
                  title="Divine Shakti Labour Solution Pvt. Limited — Jaipur, Rajasthan 303905"
                  src="https://maps.google.com/maps?q=Jaipur,Rajasthan,303905,India&output=embed"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
