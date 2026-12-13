import Link from "next/link";
import { HomeCarousel } from "@/components/home-carousel";
import { MessengerWidget } from "@/components/messenger-widget";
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
    return <svg viewBox="0 0 24 24" className="size-10" aria-hidden><circle cx="12" cy="12" r="8" {...common} /><path d="M12 8v4l2.5 2" {...common} /></svg>;
  }
  if (name === "key") {
    return <svg viewBox="0 0 24 24" className="size-10" aria-hidden><circle cx="8" cy="14" r="3.2" {...common} /><path d="M11 14h9l-2 2 2 2" {...common} /></svg>;
  }
  if (name === "code") {
    return (
      <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
        <rect x="4" y="5" width="16" height="14" rx="2" {...common} />
        <path d="m9 10-2 2 2 2M15 10l2 2-2 2M13 9l-2 6" {...common} />
      </svg>
    );
  }
  if (name === "heart") {
    return <svg viewBox="0 0 24 24" className="size-10" aria-hidden><path d="M12 19s-6.5-4.2-6.5-8.2A3.4 3.4 0 0 1 12 8a3.4 3.4 0 0 1 6.5 2.8C18.5 14.8 12 19 12 19Z" {...common} /></svg>;
  }
  return <svg viewBox="0 0 24 24" className="size-10" aria-hidden><ellipse cx="12" cy="8" rx="6" ry="2.4" {...common} /><path d="M6 8v4c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V8M6 12v4c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4v-4" {...common} /></svg>;
}

function x(value: number) {
  return `${(value / 1200) * 100}%`;
}

function y(value: number, board: number) {
  return `${(value / board) * 100}%`;
}

export default function HomePage() {
  return (
    <div className="bg-white text-[#270d47]">
      <section className="relative hidden w-full md:block" style={{ containerType: "inline-size" }}>
        <div className="relative w-full" style={{ paddingBottom: `${(965 / 1200) * 100}%` }}>
          <h1
            className="absolute text-center leading-[1.19] font-bold"
            style={{ top: y(30, 965), left: x(25), width: x(1150), fontSize: "5.333cqw" }}
          >
            {pages.home.h1}
          </h1>
          <p
            className="absolute text-center"
            style={{ top: y(206, 965), left: x(233), width: x(733), fontSize: "1.417cqw" }}
          >
            Опытные специалисты. Полный пакет лицензий. Гарантия на наши работы 10 лет
          </p>
          <Link
            href="/vse-uslugi"
            className="absolute flex items-center justify-center rounded-full bg-[#252dff] font-medium text-white"
            style={{ top: y(261, 965), left: x(467), width: x(265), height: y(59, 965), fontSize: "1.417cqw" }}
          >
            Посмотреть наши услуги
          </Link>
          <img
            src="/media/home-hero.webp"
            alt="Электромонтажник у распределительного щита"
            className="absolute rounded-[1.8cqw] object-cover"
            style={{ top: y(360, 965), left: x(80), width: x(1040), height: y(445, 965) }}
          />
          <img
            src="/media/wire-blue.svg"
            alt=""
            className="pointer-events-none absolute z-10 max-w-none"
            style={{ top: y(751, 965), left: x(357), width: x(763), height: y(129, 965) }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pt-8 pb-4 text-center md:hidden">
        <h1 className="text-[32px] leading-tight font-semibold">{pages.home.h1}</h1>
        <p className="mt-4 text-[15px]">Опытные специалисты. Полный пакет лицензий. Гарантия на наши работы 10 лет</p>
        <Link href="/vse-uslugi" className="mt-5 inline-flex h-12 items-center rounded-full bg-[#252dff] px-6 text-sm font-medium text-white">
          Посмотреть наши услуги
        </Link>
        <img src="/media/home-hero.webp" alt="Электромонтажник у распределительного щита" className="mt-6 w-full rounded-3xl object-cover" />
        <img src="/media/wire-blue.svg" alt="" className="mt-[-18px] ml-auto w-[70%]" />
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-2">
        <h2 className="mb-[60px] text-center text-[32px] leading-none font-bold md:mb-[90px] md:text-[46px] md:leading-[56.58px]">Наши услуги</h2>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-3">
          {cards.map((item) => (
            <article key={item.href} className="flex min-h-[425px] flex-col overflow-hidden rounded-[10px] bg-[#f3f1fb] text-center">
              <img src={item.image} alt={item.alt} className="h-[200px] w-full object-cover" />
              <h3 className="mt-4 px-5 text-[20px] leading-[27px] font-semibold">{item.title}</h3>
              <p className="mt-2 px-5 text-[14px] leading-[21.7px] text-[#5c5470]">{item.text}</p>
              <Link href={item.href} className="mx-auto mt-4 mb-5 inline-flex h-[45px] w-[130px] items-center justify-center rounded-[32px] bg-[#252dff] text-[14px] font-medium text-white">
                Подробнее
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/vse-uslugi" className="inline-flex h-[54px] min-w-[239px] items-center justify-center rounded-[32px] bg-[#252dff] px-6 text-[16px] font-semibold text-[#f6f5f8]">
            Смотреть все услуги
          </Link>
        </div>
      </section>

      <div className="relative z-10 w-full" style={{ containerType: "inline-size" }}>
        <div className="relative h-[10cqw]">
          <img
            src="/media/wire-red.svg"
            alt=""
            className="pointer-events-none absolute max-w-none"
            style={{ left: "-8cqw", top: "-6.58cqw", width: "48cqw", height: "16.58cqw" }}
          />
        </div>
      </div>

      <section className="mx-auto max-w-[1200px] px-5 py-10">
        <h2 className="mx-auto max-w-[1030px] text-center text-[32px] leading-[1.23] font-semibold md:text-[42px] md:leading-[51.66px]">
          Почему клиенты выбирают нас для электромонтажных работ
        </h2>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-[1fr_560px]">
          <ul className="space-y-6">
            {reasonsHome.map((item, index) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-0.5 text-[#270d47]"><ReasonIcon name={reasonIcons[index]} /></span>
                <span>
                  <span className="block text-[20px] leading-[27px] font-semibold">{item.title}</span>
                  <span className="mt-1 block max-w-[465px] text-[16px] leading-[24.8px] text-[#5c5470]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <img src="/media/why-handshake.webp" alt="Рукопожатие с электромонтажником" className="h-[373px] w-full rounded-[30px] object-cover md:w-[560px]" />
        </div>
      </section>

      <section className="bg-[#270d47] text-white">
        <div className="relative hidden w-full md:block" style={{ containerType: "inline-size" }}>
          <div className="relative w-full" style={{ paddingBottom: `${(755 / 1200) * 100}%` }}>
            <img
              src="/media/partner-panel.webp"
              alt="Электромонтажник у щита с планшетом"
              className="absolute rounded-[1.6cqw] object-cover"
              style={{ top: y(100, 755), left: x(30), width: x(555), height: y(555, 755) }}
            />
            <h2 className="absolute leading-tight font-semibold" style={{ top: y(146, 755), left: x(615), width: x(555), fontSize: "3.75cqw" }}>
              Модерн Монтаж - ваш надежный партнер по электротехническим услугам в РБ
            </h2>
            <p className="absolute" style={{ top: y(375, 755), left: x(620), fontSize: "1.417cqw" }}>Положитесь на нас!</p>
            {[
              ["Опытные профессионалы", 422],
              ["Гарантия на работы", 464],
              ["Приемлемые цены", 506],
            ].map(([label, top]) => (
              <p key={label} className="absolute flex items-center gap-[0.8cqw]" style={{ top: y(Number(top), 755), left: x(625), fontSize: "1.417cqw" }}>
                <span className="flex size-[1.6cqw] items-center justify-center rounded-full border border-white text-[1cqw]">✓</span>
                {label}
              </p>
            ))}
            <Link
              href="/wearebest"
              className="absolute flex items-center justify-center rounded-full bg-white font-medium text-[#270d47]"
              style={{ top: y(559, 755), left: x(625), width: x(206), height: y(59, 755), fontSize: "1.417cqw" }}
            >
              Узнать подробнее
            </Link>
            <a
              href={`tel:${company.phoneTel}`}
              className="absolute flex items-center justify-center rounded-full bg-[#fd4639] text-white"
              style={{ top: y(558, 755), left: x(861), width: x(60), height: y(60, 755), fontSize: "1.6cqw" }}
              aria-label="Позвонить"
            >
              <img src="/media/icons/phone-handset.svg" alt="" className="h-[53%] w-[53%]" />
            </a>
            <a href={`tel:${company.phoneTel}`} className="absolute" style={{ top: y(560, 755), left: x(931), fontSize: "1.417cqw" }}>
              Связаться с нами
            </a>
            <a href={`tel:${company.phoneTel}`} className="absolute font-medium" style={{ top: y(590, 755), left: x(931), fontSize: "1.417cqw" }}>
              +375(29)5269503
            </a>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 md:hidden">
          <img src="/media/partner-panel.webp" alt="Электромонтажник у щита с планшетом" className="w-full rounded-3xl object-cover" />
          <h2 className="text-3xl leading-tight font-semibold">Модерн Монтаж - ваш надежный партнер по электротехническим услугам в РБ</h2>
          <p>Положитесь на нас!</p>
          <ul className="space-y-2 text-sm">
            {["Опытные профессионалы", "Гарантия на работы", "Приемлемые цены"].map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
          <Link href="/wearebest" className="inline-flex h-11 w-fit items-center rounded-full bg-white px-5 text-sm font-medium text-[#270d47]">Узнать подробнее</Link>
          <a href={`tel:${company.phoneTel}`} className="font-medium">+375(29)5269503</a>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-10">
        <h2 className="pb-5 text-center text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50.4px]">Наши выполненные работы</h2>
        <HomeCarousel images={works} columns={2} imageClass="h-[500px] w-[500px] max-w-full rounded-[10px] object-cover" />
        <div className="mt-8 text-center">
          <Link href="/portfolio" className="inline-flex h-[54px] min-w-[243px] items-center justify-center rounded-[32px] bg-[#252dff] px-6 text-[16px] font-semibold text-[#f6f5f8]">
            Смотреть портфолио
          </Link>
        </div>
      </section>

      <section className="px-5 py-6">
        <h2 className="mb-[45px] text-center text-[40px] leading-none font-semibold md:mb-[90px] md:text-[60px] md:leading-[73.8px]">Сертификаты</h2>
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 md:grid-cols-4">
          {certificates.map((item) => (
            <img key={item.src} src={item.src} alt={item.alt} className="aspect-[335/446] w-full rounded-[20px] bg-[#f6f5f8] object-contain" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-10">
        <h2 className="pb-5 text-center text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50.4px]">Отзывы о нас</h2>
        <HomeCarousel images={reviews} columns={3} imageClass="h-[500px] w-[350px] max-w-full rounded-[10px] bg-white object-contain" />
      </section>

      <section className="relative overflow-hidden bg-[#270d47] text-white">
        <div className="relative hidden w-full md:block" style={{ containerType: "inline-size" }}>
          <div className="relative w-full" style={{ paddingBottom: `${(518 / 1200) * 100}%` }}>
            <img
              src="/media/cta-consult.webp"
              alt=""
              className="absolute object-contain"
              style={{ top: y(99, 518), left: x(30), width: x(416), height: y(416, 518) }}
            />
            <h2 className="absolute font-semibold" style={{ top: y(155, 518), left: x(476), width: x(492), fontSize: "3.333cqw" }}>
              Закажите консультацию
            </h2>
            <p className="absolute" style={{ top: y(212, 518), left: x(476), width: x(617), fontSize: "1.417cqw" }}>
              Наши технические специалисты с удовольствием проконсультируют вас
            </p>
            <a
              href={company.telegram}
              className="absolute flex items-center justify-center rounded-full bg-[#252dff] font-medium"
              style={{ top: y(260, 518), left: x(476), width: x(210), height: y(52, 518), fontSize: "1.417cqw" }}
            >
              Связаться с нами
            </a>
            <a
              href={`tel:${company.phoneTel}`}
              className="absolute flex items-center justify-center rounded-full bg-[#fd4639]"
              style={{ top: y(259, 518), left: x(706), width: x(60), height: y(60, 518) }}
              aria-label="Позвонить"
            >
              <img src="/media/icons/phone-handset.svg" alt="" className="h-[53%] w-[53%]" />
            </a>
            <a href={`tel:${company.phoneTel}`} className="absolute font-medium" style={{ top: y(275, 518), left: x(780), fontSize: "2cqw" }}>
              +375(29)5269503
            </a>
            <img
              src="/media/wire-white.svg"
              alt=""
              className="pointer-events-none absolute max-w-none"
              style={{ top: y(330, 518), left: x(736), width: x(464), height: y(188, 518) }}
            />
          </div>
        </div>
        <div className="mx-auto grid max-w-[1200px] gap-4 px-4 py-10 md:hidden">
          <img src="/media/cta-consult.webp" alt="" className="w-56" />
          <h2 className="text-3xl font-semibold">Закажите консультацию</h2>
          <p>Наши технические специалисты с удовольствием проконсультируют вас</p>
          <a href={company.telegram} className="inline-flex h-11 w-fit items-center rounded-full bg-[#252dff] px-5 text-sm font-medium">Связаться с нами</a>
          <a href={`tel:${company.phoneTel}`} className="text-xl font-medium">+375(29)5269503</a>
        </div>
      </section>

      <section className="bg-[#f5f4f5]">
        <div className="mx-auto flex max-w-[800px] flex-wrap items-center justify-center gap-4 px-4 py-[15px]">
          <a href="https://www.instagram.com/modernmontazh/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-[60px] w-[243px] items-center justify-center rounded-[6px] bg-[#f00075] text-white">
            <svg viewBox="0 0 24 24" className="size-7" aria-hidden><path fill="currentColor" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8.2 1.8H7.8A3 3 0 0 0 4.8 7.8v8.4a3 3 0 0 0 3 3h8.4a3 3 0 0 0 3-3V7.8a3 3 0 0 0-3-3ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8Zm4.35-2.55a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9Z" /></svg>
          </a>
          <a href="https://t.me/vlad_grune" target="_blank" rel="noreferrer" aria-label="Telegram" className="flex h-[60px] w-[243px] items-center justify-center rounded-[6px] bg-[#1d98dc] text-white">
            <svg viewBox="0 0 24 24" className="size-7" aria-hidden><path fill="currentColor" d="M19.5 5.2 4.7 10.8c-1 .4-1 1 .1 1.3l3.8 1.2 1.5 4.6c.2.5.1.7.6.7.3 0 .5-.1.7-.4l2.1-2 3.8 2.8c.7.4 1.2.2 1.4-.6l2.5-11.8c.3-1.1-.4-1.6-1.2-1.4Z" /></svg>
          </a>
          <a href="https://www.tiktok.com/@modernmontazh?_r=1" target="_blank" rel="noreferrer" aria-label="TikTok" className="flex h-[60px] w-[243px] items-center justify-center rounded-[6px] bg-black text-white">
            <svg viewBox="0 0 24 24" className="size-7" aria-hidden><path fill="currentColor" d="M14 3c.4 2.6 1.8 4.4 4.2 4.8v2.6c-1.4 0-2.7-.4-3.9-1.2v6.4c0 3.4-2.6 6.2-6.2 6.2S2.2 19 2.2 15.6 4.8 9.4 8.4 9.4c.4 0 .8 0 1.2.1v2.7a3.4 3.4 0 0 0-1.2-.2 3.4 3.4 0 1 0 3.4 3.4V3H14Z" /></svg>
          </a>
        </div>
      </section>
      <MessengerWidget />
    </div>
  );
}
