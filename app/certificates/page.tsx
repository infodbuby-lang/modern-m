import { Cta } from "@/components/cta";
import { certificates, pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.certificates);

export default function CertificatesPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.certificates.h1}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((item) => (
          <a key={item.src} href={item.src} target="_blank" rel="noreferrer">
            <img src={item.src} alt={item.alt} className="w-full rounded-xl border border-[#e3ddea] bg-white" />
          </a>
        ))}
      </section>
      <Cta />
    </>
  );
}
