import Link from "next/link";
import articles from "@/content/articles.json";
import { Article } from "@/components/article";
import { ConsultBand } from "@/components/consult-band";
import { HomeCarousel } from "@/components/home-carousel";
import { LeadButton } from "@/components/lead-button";
import { PageCover } from "@/components/page-cover";
import { PerkList } from "@/components/perk-list";
import { certificates, projects, SITE, type ServicePage } from "@/lib/site";
import { serviceVisual } from "@/lib/visual";

const articleMap = articles as Record<string, string[]>;

export function ServiceView({ service }: { service: ServicePage }) {
  const blocks = articleMap[service.articleKey] ?? [];
  const visual = serviceVisual[service.path];
  const project = projects.find((item) => item.title === service.projectTitle);
  const images = project?.images ?? [{ src: service.projectImage, alt: service.projectAlt }];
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
      <PageCover
        image={visual?.cover ?? service.projectImage}
        title={service.h1}
        lead={service.lead}
        height="50vh"
        video={service.path === "/osveshenie"}
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 py-[60px] md:grid-cols-2">
          <div>
            <h2 className="text-[32px] leading-[1.23] font-semibold md:text-[42px] md:leading-[52px]">Что мы предлагаем:</h2>
            <div className="mt-6 max-w-[500px] space-y-6 text-[20px] leading-[31px]">
              {service.blocks.map((block) => (
                <div key={block.title}>
                  <h3 className="text-[24px] leading-[1.3] font-semibold">{block.title}</h3>
                  <p className="mt-3">{block.text}</p>
                </div>
              ))}
            </div>
          </div>
          <img src={visual?.feature ?? service.projectImage} alt="" className="h-[420px] w-full rounded-[15px] object-cover md:h-[700px]" />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-10 md:py-16">
        <h2 className="text-[32px] leading-[1.23] font-semibold md:text-[42px] md:leading-[52px]">{service.stepsTitle}</h2>
        <ol className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-3">
          {service.steps.map((step, index) => (
            <li key={step.title} className="max-w-[360px]">
              <span className="flex size-[38px] items-center justify-center rounded-full bg-[#222] text-[16px] leading-none font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-[20px] leading-[27px] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-[23px]">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <LeadButton kind="consult" source="page" className="inline-flex h-[60px] min-w-[290px] items-center justify-center rounded-full bg-[#252dff] px-8 text-[16px] font-semibold text-white">
            Получить консультацию
          </LeadButton>
        </div>
      </section>

      <PerkList title={service.perksTitle} items={service.perks} icons={visual?.icons ?? []} />

      <section className="mx-auto max-w-[1200px] px-5 py-8">
        <p className="text-[20px] leading-[31px] font-semibold">Наши выполненные обьекты</p>
        <h2 className="mt-4 max-w-[960px] text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50px]">{service.projectTitle}</h2>
        <ul className="mt-4 max-w-[640px] space-y-1 text-[18px] leading-[1.5]">
          {service.projectItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-8">
          <HomeCarousel images={images} columns={2} imageClass="h-[500px] w-[560px] max-w-full rounded-[10px] object-cover" />
        </div>
        <div className="mt-8 text-center">
          <Link href="/portfolio" className="inline-flex h-[54px] min-w-[243px] items-center justify-center rounded-[32px] bg-[#252dff] px-6 text-[16px] font-semibold text-[#f6f5f8]">
            Смотреть портфолио
          </Link>
        </div>
      </section>

      <section className="px-5 py-6">
        <h2 className="mb-10 text-center text-[40px] leading-none font-semibold md:mb-[90px] md:text-[60px] md:leading-[74px]">Сертификаты</h2>
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 md:grid-cols-4">
          {certificates.slice(0, 4).map((item) => (
            <img key={item.src} src={item.src} alt={item.alt} className="aspect-[335/446] w-full rounded-[20px] bg-[#f6f5f8] object-contain" />
          ))}
        </div>
      </section>

      {blocks.length > 0 ? (
        <section className="mx-auto max-w-[1160px] px-5 py-10">
          <Article blocks={blocks} large />
        </section>
      ) : null}
      <ConsultBand />
    </>
  );
}
