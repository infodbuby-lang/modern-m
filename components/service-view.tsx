import Link from "next/link";
import articles from "@/content/articles.json";
import { Article } from "@/components/article";
import { Cta } from "@/components/cta";
import type { ServicePage } from "@/lib/site";
import { SITE } from "@/lib/site";

const articleMap = articles as Record<string, string[]>;

export function ServiceView({ service }: { service: ServicePage }) {
  const blocks = articleMap[service.articleKey] ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: SITE },
      { "@type": "ListItem", position: 2, name: "Услуги", item: `${SITE}/vse-uslugi` },
      { "@type": "ListItem", position: 3, name: service.h1, item: `${SITE}${service.path}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">Главная</Link>
            <span className="px-2">/</span>
            <Link href="/vse-uslugi" className="hover:text-white">Услуги</Link>
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{service.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">{service.lead}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold text-[#270d47]">Что мы предлагаем:</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {service.blocks.map((block) => (
            <article key={block.title} className="rounded-2xl border border-[#e3ddea] bg-white p-5">
              <h3 className="font-semibold">{block.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5c5470]">{block.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold text-[#270d47]">{service.stepsTitle}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {service.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl bg-[#f6f5f8] p-5">
                <p className="text-sm font-semibold text-[#262eff]">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c5470]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold text-[#270d47]">{service.perksTitle}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {service.perks.map((perk) => (
            <li key={perk.title} className="border-l-2 border-[#fe4739] pl-4">
              <h3 className="font-semibold">{perk.title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#5c5470]">{perk.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <img src={service.projectImage} alt={service.projectAlt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <p className="text-sm font-medium text-[#262eff]">Наши выполненные обьекты</p>
            <h2 className="mt-2 text-2xl font-semibold">{service.projectTitle}</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#2a2140]">
              {service.projectItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link href="/portfolio" className="mt-5 inline-block text-sm font-medium text-[#262eff]">
              Смотреть портфолио
            </Link>
          </div>
        </div>
      </section>
      {blocks.length > 0 ? (
        <section className="mx-auto max-w-3xl px-4 py-14">
          <Article blocks={blocks} />
        </section>
      ) : null}
      <Cta />
    </>
  );
}
