import Link from "next/link";
import { Cta } from "@/components/cta";
import { catalog, certificates, company, pageMetadata, pages, projects, reasonsHome, reviews } from "@/lib/site";

export const metadata = pageMetadata(pages.home);

export default function HomePage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{pages.home.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">
              Опытные специалисты. Полный пакет лицензий. Гарантия на наши работы 10 лет
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/vse-uslugi" className="inline-flex h-11 items-center rounded-lg bg-white px-5 text-sm font-medium text-[#270d47]">
                Посмотреть наши услуги
              </Link>
              <a href={`tel:${company.phoneTel}`} className="inline-flex h-11 items-center rounded-lg border border-white/40 px-5 text-sm font-medium text-white">
                Связаться с нами
              </a>
            </div>
          </div>
          <img
            src="/media/hero-electrician.webp"
            alt="Сборка электрощита"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold text-[#270d47]">Наши услуги</h2>
          <Link href="/vse-uslugi" className="text-sm font-medium text-[#262eff]">Смотреть все услуги</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {catalog.slice(0, 3).map((item) => (
            <Link key={item.href} href={item.href} className="rounded-2xl border border-[#e3ddea] bg-white p-6 hover:border-[#262eff]">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5c5470]">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="max-w-2xl text-3xl font-semibold text-[#270d47]">
            Почему клиенты выбирают нас для электромонтажных работ
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {reasonsHome.map((item) => (
              <article key={item.title} className="rounded-2xl bg-[#f6f5f8] p-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c5470]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-semibold text-[#270d47]">Положитесь на нас!</h2>
            <p className="mt-4 text-lg">Модерн Монтаж - ваш надежный партнер по электротехническим услугам в РБ</p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>Гарантия на работы</li>
              <li>Приемлемые цены</li>
              <li>Опытные профессионалы</li>
            </ul>
            <a href={company.telegram} className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#262eff] px-5 text-sm font-medium text-white">Узнать подробнее</a>
          </div>
          <img src="/media/team.webp" alt="Специалисты на объекте" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-semibold text-[#270d47]">Наши выполненные работы</h2>
            <Link href="/portfolio" className="text-sm font-medium text-[#262eff]">Портфолио</Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <Link key={project.title} href="/portfolio" className="group">
                <img src={project.images[0].src} alt={project.images[0].alt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
                <h3 className="mt-3 font-medium group-hover:text-[#262eff]">{project.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-[#270d47]">Сертификаты</h2>
          <Link href="/certificates" className="text-sm font-medium text-[#262eff]">Все сертификаты</Link>
        </div>
        <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
          {certificates.map((item) => (
            <img key={item.src} src={item.src} alt={item.alt} className="h-64 w-auto rounded-xl border border-[#e3ddea] bg-white" />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-semibold text-[#270d47]">Отзывы о нас</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((item) => (
              <img key={item.src} src={item.src} alt={item.alt} className="w-full rounded-xl border border-[#e3ddea] bg-white" />
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
