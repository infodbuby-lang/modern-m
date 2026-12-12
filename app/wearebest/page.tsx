import Link from "next/link";
import { Cta } from "@/components/cta";
import { certificates, pageMetadata, pages, projects, reasonsTen, reviews } from "@/lib/site";

export const metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.about.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            От автоматизации и освещения до видеонаблюдения и зарядных станций
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold text-[#270d47]">Почему клиенты выбирают нас для электромонтажных работ</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-5">
          {reasonsTen.map((item) => (
            <article key={item.title}>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5c5470]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold">Сертификаты</h2>
          <div className="mt-6 flex gap-4 overflow-x-auto">
            {certificates.slice(0, 4).map((item) => (
              <img key={item.src} src={item.src} alt={item.alt} className="h-56 w-auto rounded-xl bg-[#f6f5f8]" />
            ))}
          </div>
          <Link href="/certificates" className="mt-4 inline-block text-sm font-medium text-[#262eff]">Все сертификаты</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold">Отзывы</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((item) => (
            <img key={item.src} src={item.src} alt={item.alt} className="w-full rounded-xl border border-[#e3ddea] bg-white" />
          ))}
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold">Наши выполненные работы</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((project) => (
              <Link key={project.title} href="/portfolio">
                <img src={project.images[0].src} alt={project.images[0].alt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
                <h3 className="mt-2 font-medium">{project.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
