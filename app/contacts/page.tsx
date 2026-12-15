import { company, pageMetadata, pages } from "@/lib/site";
import { PageCover } from "@/components/page-cover";

export const metadata = pageMetadata(pages.contacts);

const mapSrc =
  "https://yandex.by/map-widget/v1/?ll=27.518,53.931&z=16&text=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%A2%D0%B8%D0%BC%D0%B8%D1%80%D1%8F%D0%B7%D0%B5%D0%B2%D0%B0%2065%D0%90";

const photos = ["/media/contact-1.webp", "/media/contact-2.webp", "/media/contact-3.webp"];

export default function ContactsPage() {
  return (
    <>
      <PageCover image="/media/covers/plain.svg" title="Контакты" height="40vh" />
      <section className="mx-auto max-w-[1200px] px-5 py-[30px]">
        <div className="grid gap-4 md:grid-cols-3">
          {photos.map((src) => (
            <img key={src} src={src} alt="" className="h-[240px] w-full rounded-[10px] object-cover md:h-[280px]" />
          ))}
        </div>
        <h2 className="mt-8 text-[32px] leading-[1.23] font-semibold md:text-[42px]">Реквизиты:</h2>
        <div className="mt-4 max-w-[640px] space-y-2 text-[20px] leading-[31px]">
          <p>{company.legal}</p>
          <p>Телефоны:</p>
          <p>
            <a href={`tel:${company.phoneTel}`}>{company.phoneTel}</a>
          </p>
          <p>
            Email: <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p>УНП {company.unp}</p>
          <p>Юридический адрес:</p>
          <p>{company.legalAddress}</p>
          <p>Расчетный счет:</p>
          <p>{company.bank}</p>
          <p>в {company.bankName},</p>
          <p>БИК: {company.bik}</p>
        </div>
      </section>
      <section className="relative h-[600px]">
        <iframe title="Офис Модерн Монтаж на карте" src={mapSrc} className="h-full w-full border-0" loading="lazy" />
        <aside className="absolute top-8 left-5 max-w-[320px] rounded-[10px] bg-white p-6 shadow-lg md:left-16">
          <h2 className="text-[28px] leading-tight font-semibold">Как к нам добраться</h2>
          <p className="mt-4 text-[16px] leading-[1.55]">
            {company.address}
            <br />
            Работаем:
            <br />
            {company.hours}
            <br />
            {company.online}
            <br />
            Задайте любой вопрос напрямую:
          </p>
        </aside>
      </section>
    </>
  );
}
