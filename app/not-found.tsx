import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24">
      <h1 className="text-4xl font-semibold text-[#270d47]">Страница не найдена</h1>
      <p className="mt-4 text-[#5c5470]">Такого адреса на сайте нет. Вернитесь на главную или откройте список услуг.</p>
      <div className="mt-6 flex gap-4 text-sm font-medium">
        <Link href="/" className="text-[#262eff]">Главная</Link>
        <Link href="/montazhelectro" className="text-[#262eff]">Услуги</Link>
        <Link href="/contacts" className="text-[#262eff]">Контакты</Link>
      </div>
    </section>
  );
}
