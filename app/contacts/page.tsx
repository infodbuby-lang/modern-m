import { company, pageMetadata, pages } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

export const metadata = pageMetadata(pages.contacts);

const mapSrc =
  "https://yandex.by/map-widget/v1/?text=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%A2%D0%B8%D0%BC%D0%B8%D1%80%D1%8F%D0%B7%D0%B5%D0%B2%D0%B0%2065%D0%90&z=16";

export default function ContactsPage() {
  return (
    <>
      <section className="bg-[#270d47] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-semibold md:text-5xl">{pages.contacts.h1}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6">
          <h2 className="text-2xl font-semibold">Реквизиты:</h2>
          <dl className="mt-4 space-y-3 text-sm leading-6">
            <div><dt className="text-[#5c5470]">Компания</dt><dd>{company.legal}</dd></div>
            <div><dt className="text-[#5c5470]">УНП</dt><dd>{company.unp}</dd></div>
            <div><dt className="text-[#5c5470]">Телефоны</dt><dd><a href={`tel:${company.phoneTel}`}>{company.phoneTel}</a></dd></div>
            <div><dt className="text-[#5c5470]">Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div><dt className="text-[#5c5470]">Юридический адрес</dt><dd>{company.legalAddress}</dd></div>
            <div>
              <dt className="text-[#5c5470]">Расчетный счет</dt>
              <dd>{company.bank} в {company.bankName}, БИК: {company.bik}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Как к нам добраться</h2>
          <p className="mt-4 text-sm leading-7">
            {company.address}<br />
            Работаем: {company.hours}<br />
            {company.online}<br />
            Задайте любой вопрос напрямую:
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className={buttonVariants({ className: "h-11 px-5" })} href={company.telegram}>Написать в Telegram</a>
            <a className={buttonVariants({ variant: "outline", className: "h-11 px-5" })} href={company.viber}>Написать в Viber</a>
            <a className={buttonVariants({ variant: "outline", className: "h-11 px-5" })} href={`tel:${company.phoneTel}`}>Консультация</a>
          </div>
          <iframe
            title="Офис Модерн Монтаж на карте"
            src={mapSrc}
            className="mt-6 h-72 w-full rounded-2xl border border-[#e3ddea]"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
