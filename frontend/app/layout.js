import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/common/BackToTop";
import AppShell from "@/components/common/AppShell";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://divineshakti.co.in"),
  title: { default: "DivineShakti | Workforce & Industrial Solutions", template: "%s | DivineShakti" },
  description: "Divine Shakti Labour Solution Pvt. Limited provides dependable manpower, facility management, material supply, procurement and forklift services across India.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "DivineShakti | Workforce & Industrial Solutions",
    description: "Workforce, facility management, material supply, procurement and forklift solutions.",
    siteName: "Divine Shakti Labour Solution Pvt. Limited",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo/divine-shakti-logo.jpg", width: 1024, height: 683, alt: "Divine Shakti Labour Solution Pvt. Limited" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DivineShakti | Workforce & Industrial Solutions",
    description: "Workforce, facility management, material supply, procurement and forklift solutions.",
    images: ["/logo/divine-shakti-logo.jpg"],
  },
  icons: {
    icon: "/logo/divine-shakti-logo.jpg",
    apple: "/logo/divine-shakti-logo.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <JsonLd data={{
          "@context":"https://schema.org",
          "@type":"LocalBusiness",
          name:"DivineShakti",
          legalName:"Divine Shakti Labour Solution Pvt. Limited",
          url:"https://divineshakti.co.in",
          logo:"https://divineshakti.co.in/logo/divine-shakti-logo.jpg",
          email:"contact@divineshakti.co.in",
          telephone:["+91-9001730118","+91-9602051181"],
          address:{
            "@type":"PostalAddress",
            addressLocality:"Jaipur",
            addressRegion:"Rajasthan",
            postalCode:"303905",
            addressCountry:"IN"
          },
          sameAs:[
            "https://www.instagram.com/prem.forsure?cnvx=MWZsMjBvbHUyN3Z1eg==",
            "https://www.facebook.com/share/18n6gxszSF/",
            "https://www.justdial.com/Jaipur/Divine-Shakti-Labour-Solutions-Pvt-Ltd-Near-Jecrc-University-Vidhani/0141PX141-X141-251202121151-D9X8_BZDET"
          ],
          description:"Workforce, facility management, material supply, procurement and diesel forklift service solutions."
        }} />
        <AppShell>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </AppShell>
      </body>
    </html>
  );
}
