import Link from "next/link";
import { Cta } from "@/components/cta";
import { catalog, pageMetadata, pages, reasonsTen, workSteps } from "@/lib/site";

export const metadata = pageMetadata(pages.services);

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.services.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            От автоматизации и освещения до видеонаблюдения и зарядных станций
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-2">
        {catalog.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-2xl border border-[#e3ddea] bg-white p-6 hover:border-[#262eff]">
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-[#5c5470]">{item.text}</p>
          </Link>
        ))}
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold text-[#270d47]">Почему клиенты выбирают нас для электромонтажных работ</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-5">
            {reasonsTen.map((item) => (
              <article key={item.title}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c5470]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold text-[#270d47]">Как мы работаем</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {workSteps.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white p-5">
              <p className="text-sm font-semibold text-[#262eff]">{index + 1}</p>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5c5470]">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <h2 className="text-2xl font-semibold">Проекты, которые говорят сами за себя</h2>
          <p className="mt-3 text-[#5c5470]">Посмотрите наше портфолио завершенных проектов</p>
          <Link href="/portfolio" className="mt-4 inline-block font-medium text-[#262eff]">Смотреть портфолио</Link>
        </div>
      </section>
      <Cta />
    </>
  );
}
