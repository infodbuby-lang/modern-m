import Link from "next/link";
import { HomeCarousel } from "@/components/home-carousel";
import { LeadButton } from "@/components/lead-button";
import { catalog, certificates, company, pageMetadata, pages, reasonsHome, reviews } from "@/lib/site";

export const metadata = pageMetadata(pages.home);

const cards = [
  { ...catalog[0], image: "/media/card-light.webp", alt: "Освещение фасада BELEXPO" },
  { ...catalog[1], image: "/media/card-electro.webp", alt: "Сборка электрощита" },
  { ...catalog[2], image: "/media/card-ev.webp", alt: "Зарядные станции для электромобилей" },
];

const works = [
  { src: "/media/work-214.webp", alt: "Выполненная электромонтажная работа" },
  { src: "/media/work-215.webp", alt: "Выполненная электромонтажная работа" },
  { src: "/media/work-213.webp", alt: "Выполненная электромонтажная работа" },
  { src: "/media/work-220.webp", alt: "Выполненная электромонтажная работа" },
];

const reasonIcons = ["clock", "key", "code", "heart", "coins"] as const;

function ReasonIcon({ name }: { name: (typeof reasonIcons)[number] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "clock") {
    return <svg viewBox="0 0 24 24" className="size-8" aria-hidden><circle cx="12" cy="12" r="8" {...common} /><path d="M12 8v4l2.5 2" {...common} /></svg>;
  }
  if (name === "key") {
    return <svg viewBox="0 0 24 24" className="size-8" aria-hidden><circle cx="8" cy="14" r="3.2" {...common} /><path d="M11 14h9l-2 2 2 2" {...common} /></svg>;
  }
  if (name === "code") {
    return (
      <svg viewBox="0 0 24 24" className="size-8" aria-hidden>
        <rect x="4" y="5" width="16" height="14" rx="2" {...common} />
        <path d="m9 10-2 2 2 2M15 10l2 2-2 2M13 9l-2 6" {...common} />
      </svg>
    );
  }
  if (name === "heart") {
    return <svg viewBox="0 0 24 24" className="size-8" aria-hidden><path d="M12 19s-6.5-4.2-6.5-8.2A3.4 3.4 0 0 1 12 8a3.4 3.4 0 0 1 6.5 2.8C18.5 14.8 12 19 12 19Z" {...common} /></svg>;
  }
  return <svg viewBox="0 0 24 24" className="size-8" aria-hidden><ellipse cx="12" cy="8" rx="6" ry="2.4" {...common} /><path d="M6 8v4c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V8M6 12v4c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4v-4" {...common} /></svg>;
}

export default function HomePage() {
  return (
    <div className="bg-white text-[#270d47]">
      <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-6 text-center">
        <h1 className="mx-auto max-w-[1100px] text-[34px] leading-[1.12] font-semibold tracking-tight md:text-[64px] md:leading-[1.05]">
          {pages.home.h1}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-[15px] md:text-[17px]">
          Опытные специалисты. Полный пакет лицензий. Гарантия на наши работы 10 лет
        </p>
        <Link href="/vse-uslugi" className="mt-7 inline-flex h-12 items-center rounded-full bg-[#252dff] px-7 text-sm font-medium text-white">
          Посмотреть наши услуги
        </Link>
        <img
          src="/media/home-hero.webp"
          alt="Электромонтажник у распределительного щита"
          className="mx-auto mt-10 aspect-[1040/445] w-full max-w-[1040px] rounded-[28px] object-cover"
        />
      </section>

      <svg viewBox="0 0 1200 70" className="mx-auto h-14 w-full max-w-5xl" aria-hidden>
        <path d="M40 36C220 8 380 62 620 30s360-28 540 8" fill="none" stroke="#252dff" strokeWidth="14" strokeLinecap="round" />
      </svg>

      <section className="mx-auto max-w-[1200px] px-4 py-12">
        <h2 className="text-center text-4xl font-semibold md:text-5xl">Наши услуги</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((item) => (
            <article key={item.href} className="flex flex-col rounded-[28px] bg-[#f3f1fb] p-3 text-center shadow-[0_10px_30px_rgba(39,13,71,0.06)]">
              <img src={item.image} alt={item.alt} className="aspect-[4/3] w-full rounded-[22px] object-cover" />
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 px-3 text-sm leading-relaxed text-[#5c5470]">{item.text}</p>
              <Link href={item.href} className="mx-auto mt-6 mb-4 inline-flex h-11 items-center rounded-full bg-[#252dff] px-7 text-sm font-medium text-white">
                Подробнее
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/vse-uslugi" className="inline-flex h-12 items-center rounded-full bg-[#252dff] px-8 text-sm font-medium text-white">
            Смотреть все услуги
          </Link>
        </div>
      </section>

      <svg viewBox="0 0 1200 70" className="mx-auto h-14 w-full max-w-5xl" aria-hidden>
        <path d="M30 28C240 8 420 20 640 40s340 36 530-8" fill="none" stroke="#fd4639" strokeWidth="12" strokeLinecap="round" />
      </svg>

      <section className="mx-auto max-w-[1100px] px-4 py-12">
        <h2 className="text-center text-3xl font-semibold md:text-5xl">
          Почему клиенты выбирают нас для электромонтажных работ
        </h2>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <ul className="space-y-6">
            {reasonsHome.map((item, index) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1 text-[#270d47]"><ReasonIcon name={reasonIcons[index]} /></span>
                <span>
                  <span className="block text-lg font-semibold">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#5c5470]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <img src="/media/why-handshake.webp" alt="Рукопожатие с электромонтажником" className="w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section className="bg-[#270d47] text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-16 md:grid-cols-2">
          <img src="/media/partner-panel.webp" alt="Электромонтажник у щита с планшетом" className="w-full rounded-[28px] object-cover" />
          <div>
            <h2 className="text-3xl leading-tight font-semibold md:text-[42px]">
              Модерн Монтаж - ваш надежный партнер по электротехническим услугам в РБ
            </h2>
            <p className="mt-6 text-white/80">Положитесь на нас!</p>
            <ul className="mt-4 space-y-3 text-sm">
              {["Опытные профессионалы", "Гарантия на работы", "Приемлемые цены"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex size-5 items-center justify-center rounded-full border border-white text-xs">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/wearebest" className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-[#270d47]">
                Узнать подробнее
              </Link>
              <LeadButton kind="consult" className="inline-flex h-11 items-center rounded-full bg-[#252dff] px-5 text-sm font-medium text-white">
                Связаться с нами
              </LeadButton>
              <a href={`tel:${company.phoneTel}`} className="text-lg font-medium">+375(29)5269503</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <h2 className="text-center text-3xl font-semibold md:text-5xl">Наши выполненные работы</h2>
        <div className="mt-6">
          <HomeCarousel images={works} />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-8">
        <h2 className="text-center text-3xl font-semibold md:text-5xl">Сертификаты</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {certificates.map((item) => (
            <img key={item.src} src={item.src} alt={item.alt} className="h-64 w-full rounded-2xl bg-[#f6f5f8] object-contain p-2 md:h-72" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <h2 className="text-center text-3xl font-semibold md:text-5xl">Отзывы о нас</h2>
        <div className="mt-6">
          <HomeCarousel images={reviews} fit="contain" />
        </div>
      </section>

      <section className="bg-[#270d47] text-white">
        <div className="mx-auto grid max-w-[1100px] items-center gap-6 px-4 py-12 md:grid-cols-[280px_1fr]">
          <img src="/media/cta-consult.webp" alt="" className="mx-auto w-full max-w-xs" />
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-semibold md:text-5xl">Закажите консультацию</h2>
            <p className="mt-3 text-white/80">Наши технические специалисты с удовольствием проконсультируют вас</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <LeadButton kind="consult" className="inline-flex h-12 items-center rounded-full bg-[#252dff] px-6 text-sm font-medium text-white">
                Связаться с нами
              </LeadButton>
              <a href={`tel:${company.phoneTel}`} className="inline-flex items-center gap-3 text-lg font-medium">
                <span className="flex size-12 items-center justify-center rounded-full bg-[#fd4639] text-xl">☎</span>
                +375(29)5269503
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-[720px] flex-col items-center justify-center gap-6 px-4 py-10 sm:flex-row sm:gap-16">
          <a href={company.telegram} className="text-center text-sm font-medium text-[#270d47]">Написать в Telegram</a>
          <LeadButton kind="consult" className="text-sm font-medium text-[#270d47]">Консультация</LeadButton>
          <a href={company.viber} className="text-center text-sm font-medium text-[#270d47]">Написать в Viber</a>
        </div>
      </section>
    </div>
  );
}
