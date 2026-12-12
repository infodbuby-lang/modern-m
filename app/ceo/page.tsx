import articles from "@/content/articles.json";
import { Article } from "@/components/article";
import { company, pageMetadata, pages } from "@/lib/site";

export const metadata = pageMetadata(pages.ceo);

export default function CeoPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <p className="text-sm text-white/70">Обо мне</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{pages.ceo.h1}</h1>
          <p className="mt-4 text-white/80">
            Собственник и директор {company.legal}. УНП {company.unp}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10 text-sm leading-7">
        <p>modernm.by, {company.email}</p>
        <p>{company.address}</p>
        <p>
          <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          {" · "}
          <a href={`mailto:${company.ceoEmail}`}>{company.ceoEmail}</a>
        </p>
      </section>
      <article className="mx-auto max-w-3xl px-4 pb-14">
        <h2 className="mb-4 text-2xl font-semibold">Партнерам и клиентам:</h2>
        <Article blocks={articles.ceo} />
      </article>
    </>
  );
}
