import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MessengerWidget } from "@/components/messenger-widget";
import { UtmCapture } from "@/components/utm-capture";
import { company, SITE } from "@/lib/site";
import "./globals.css";

const GTM_ID = "GTM-PTW84QXB";

const tildaSans = localFont({
  src: "./fonts/TildaSans-VF.woff2",
  variable: "--font-tilda",
  weight: "250 1000",
  display: "swap",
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
    <html lang="ru" className={`${tildaSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[#270d47]">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="gtm" strategy="beforeInteractive">{`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
        `}</Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <UtmCapture />
        <Header />
        <main>{children}</main>
        <Footer />
        <MessengerWidget />
      </body>
    </html>
  );
}
