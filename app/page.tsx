import Link from "next/link";
import { HomeCarousel } from "@/components/home-carousel";
import { catalog, certificates, company, pageMetadata, pages, reasonsHome, reviews } from "@/lib/site";

export const metadata = pageMetadata(pages.home);

const industrial = catalog.find((item) => item.href === "/montazhelectro");
const charging = catalog.find((item) => item.href === "/electrozapravka");

const cards = [
  { ...catalog[0], image: "/media/card-light.webp", alt: "Освещение фасада BELEXPO" },
  { ...industrial!, image: "/media/card-electro.webp", alt: "Сборка электрощита" },
  { ...charging!, image: "/media/card-ev.webp", alt: "Зарядные станции для электромобилей" },
];

const works = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  src: `/media/works/${String(n).padStart(2, "0")}.webp`,
  alt: "Выполненная электромонтажная работа",
}));

const reasonIcons = [
  "watch_clock_time",
  "key_full_construction",
  "site_code_coding",
  "4wed_heart",
  "coins_money_benefit_cost",
];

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
            className="absolute text-center text-[#523c6c]"
            style={{ top: y(206, 965), left: x(233), width: x(733), fontSize: "1.417cqw", lineHeight: 1.59 }}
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
        <p className="mt-4 text-[15px] text-[#523c6c]">Опытные специалисты. Полный пакет лицензий. Гарантия на наши работы 10 лет</p>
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
            <article key={item.href} className="service-card flex min-h-[425px] flex-col overflow-hidden rounded-[10px] bg-[#f6f7ff] text-center">
              <img src={item.image} alt={item.alt} className="h-[200px] w-full object-cover" />
              <h3 className="mt-4 px-5 text-[20px] leading-[1.35] font-semibold">{item.title}</h3>
              <p className="mt-2 px-5 text-[14px] leading-[1.55]">{item.text}</p>
              <Link href={item.href} className="mx-auto mt-4 mb-5 inline-flex h-[45px] w-[130px] items-center justify-center rounded-[32px] bg-[#252dff] text-[14px] font-medium text-white">
                Подробнее
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/vse-uslugi" className="btn-shine appear inline-flex h-[54px] min-w-[239px] items-center justify-center rounded-[32px] bg-[#252dff] px-6 text-[16px] font-semibold text-[#f6f5f8]">
            <span className="btn-shine-bar" aria-hidden />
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
          <ul>
            {reasonsHome.map((item, index) => (
              <li key={item.title} className="mb-[50px] flex gap-[30px] last:mb-0">
                <img src={`/media/icons/perks/${reasonIcons[index]}.svg`} alt="" className="size-[65px] shrink-0" />
                <span>
                  <span className="block text-[28px] leading-[1.17] font-semibold">{item.title}</span>
                  <span className="mt-[15px] block max-w-[465px] text-[16px] leading-[1.55]">{item.text}</span>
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
                <img src="/media/icons/partner-badge.svg" alt="" className="size-[2cqw] shrink-0" />
                {label}
              </p>
            ))}
            <Link
              href="/wearebest"
              className="appear absolute flex items-center justify-center rounded-full bg-[#252dff] font-medium text-white"
              style={{ top: y(559, 755), left: x(625), width: x(206), height: y(59, 755), fontSize: "1.417cqw", animationDuration: "0.5s" }}
            >
              Узнать подробнее
            </Link>
            <a
              href={`tel:${company.phoneTel}`}
              className="appear absolute flex items-center justify-center rounded-full bg-[#fd4639] text-white"
              style={{ top: y(558, 755), left: x(861), width: x(60), height: y(60, 755), fontSize: "1.6cqw", animationDuration: "0.5s" }}
              aria-label="Позвонить"
            >
              <img src="/media/icons/phone-handset.svg" alt="" className="h-[53%] w-[53%]" />
            </a>
            <a href={`tel:${company.phoneTel}`} className="appear absolute" style={{ top: y(560, 755), left: x(931), fontSize: "1.417cqw" }}>
              Связаться с нами
            </a>
            <a href={`tel:${company.phoneTel}`} className="appear absolute font-medium" style={{ top: y(590, 755), left: x(931), fontSize: "1.417cqw" }}>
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
              <li key={item} className="flex items-center gap-2">
                <img src="/media/icons/partner-badge.svg" alt="" className="size-6" />
                {item}
              </li>
            ))}
          </ul>
          <Link href="/wearebest" className="inline-flex h-11 w-fit items-center rounded-full bg-white px-5 text-sm font-medium text-[#270d47]">Узнать подробнее</Link>
          <a href={`tel:${company.phoneTel}`} className="font-medium">+375(29)5269503</a>
        </div>
      </section>

      <section className="py-10">
        <h2 className="mx-auto max-w-[1200px] px-5 pb-5 text-center text-[32px] leading-[1.2] font-medium md:text-[42px] md:leading-[50.4px]">Наши выполненные работы</h2>
        <HomeCarousel loop images={works} imageClass="h-[420px] w-[78vw] shrink-0 rounded-[10px] object-cover md:h-[460px] md:w-[380px]" />
        <div className="mt-8 text-center">
          <Link href="/portfolio" className="btn-shine appear inline-flex h-[54px] min-w-[243px] items-center justify-center rounded-[32px] bg-[#252dff] px-6 text-[16px] font-semibold text-[#f6f5f8]">
            <span className="btn-shine-bar" aria-hidden />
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
          <a href={company.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="flex h-[60px] w-[243px] items-center justify-center rounded-[6px] bg-[#1d98dc] text-white">
            <svg viewBox="0 0 24 24" className="size-7" aria-hidden><path fill="currentColor" d="M19.5 5.2 4.7 10.8c-1 .4-1 1 .1 1.3l3.8 1.2 1.5 4.6c.2.5.1.7.6.7.3 0 .5-.1.7-.4l2.1-2 3.8 2.8c.7.4 1.2.2 1.4-.6l2.5-11.8c.3-1.1-.4-1.6-1.2-1.4Z" /></svg>
          </a>
          <a href="https://www.tiktok.com/@modernmontazh?_r=1" target="_blank" rel="noreferrer" aria-label="TikTok" className="flex h-[60px] w-[243px] items-center justify-center rounded-[6px] bg-black text-white">
            <svg viewBox="0 0 24 24" className="size-7" aria-hidden><path fill="currentColor" d="M14 3c.4 2.6 1.8 4.4 4.2 4.8v2.6c-1.4 0-2.7-.4-3.9-1.2v6.4c0 3.4-2.6 6.2-6.2 6.2S2.2 19 2.2 15.6 4.8 9.4 8.4 9.4c.4 0 .8 0 1.2.1v2.7a3.4 3.4 0 0 0-1.2-.2 3.4 3.4 0 1 0 3.4 3.4V3H14Z" /></svg>
          </a>
        </div>
      </section>
    </div>
  );
}
