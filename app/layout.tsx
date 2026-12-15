import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MessengerWidget } from "@/components/messenger-widget";
import { company, SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: "Модерн Монтаж" },
  robots: { index: true, follow: true },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: company.legal,
  url: SITE,
  telephone: `+${company.phoneTel.replace(/\D/g, "")}`,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Тимирязева, д. 65А, офис 603",
    addressLocality: "Минск",
    postalCode: "220035",
    addressCountry: "BY",
  },
  areaServed: "Беларусь",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[#1b1430]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <MessengerWidget />
      </body>
    </html>
  );
}
