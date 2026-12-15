import { ConsultBand } from "@/components/consult-band";
import { HomeCarousel } from "@/components/home-carousel";
import { PageCover } from "@/components/page-cover";
import { PerkList } from "@/components/perk-list";
import { certificates, pageMetadata, pages, projects, reviews } from "@/lib/site";

export const metadata = pageMetadata(pages.about);

const perks = [
  { title: "Опыт >10 лет", text: "Выполнили более 70 проектов в жилом и коммерческом секторе." },
  { title: "Соблюдение стандартов", text: "Работы выполняются с учётом ПУЭ, ТКП, ГОСТ и требований пожарной безопасности." },
  { title: "Современное оборудование", text: "Используем высококачественные инструменты и материалы для обеспечения надёжности." },
  { title: "Гарантия до 10 лет", text: "Предоставляем гарантию на монтаж и установленное оборудование." },
  { title: "Прозрачная смета", text: "Цена фиксируется в договоре, без скрытых доплат." },
];

const works = projects.flatMap((project) => project.images).slice(0, 8);

export default function AboutPage() {
  return (
    <>
      <PageCover
        image="/media/covers/plain.svg"
        title="Почему нам доверяют"
        lead="От автоматизации и освещения до видеонаблюдения и зарядных станций"
        height="40vh"
      />
      <PerkList
        title="Почему клиенты выбирают нас для электромонтажных работ"
        items={perks}
        icons={["watch_clock_time", "key_full_construction", "site_code_coding", "4wed_heart", "coins_money_benefit_cost"]}
      />
      <section className="px-5 py-6">
        <h2 className="mb-10 text-center text-[40px] leading-none font-semibold md:mb-[90px] md:text-[60px] md:leading-[74px]">Сертификаты</h2>
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 md:grid-cols-4">
          {certificates.slice(0, 4).map((item) => (
            <img key={item.src} src={item.src} alt={item.alt} className="aspect-[335/446] w-full rounded-[20px] bg-[#f6f5f8] object-contain" />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-10">
        <h2 className="pb-5 text-center text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50px]">Отзывы</h2>
        <HomeCarousel images={reviews} columns={3} imageClass="h-[500px] w-[350px] max-w-full rounded-[10px] bg-white object-contain" />
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-10">
        <h2 className="pb-5 text-center text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50px]">Наши выполненные работы</h2>
        <HomeCarousel images={works} columns={2} imageClass="h-[500px] w-[500px] max-w-full rounded-[10px] object-cover" />
      </section>
      <ConsultBand />
    </>
  );
}
