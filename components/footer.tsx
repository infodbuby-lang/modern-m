import Link from "next/link";
import { catalog, company } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[#e3ddea] bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold text-[#270d47]">МодернМонтаж</p>
          <p className="mt-2 text-sm text-[#5c5470]">Современные электротехнические решения</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Услуги</p>
          <ul className="mt-3 space-y-2 text-sm">
            {catalog.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-[#262eff]" href={item.href}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Страницы</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-[#262eff]" href="/">Главная</Link></li>
            <li><Link className="hover:text-[#262eff]" href="/portfolio">Портфолио</Link></li>
            <li><Link className="hover:text-[#262eff]" href="/blog">Блог</Link></li>
            <li><Link className="hover:text-[#262eff]" href="/wearebest">О нас</Link></li>
            <li><Link className="hover:text-[#262eff]" href="/certificates">Сертификаты</Link></li>
            <li><Link className="hover:text-[#262eff]" href="/summ">Цены</Link></li>
            <li><Link className="hover:text-[#262eff]" href="/contacts">Контакты</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Контакты</p>
          <p className="mt-3">{company.address}</p>
          <p className="mt-2">
            <a className="hover:text-[#262eff]" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          </p>
          <p className="mt-2">
            <a className="hover:text-[#262eff]" href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p className="mt-2">
            <a className="hover:text-[#262eff]" href={`mailto:${company.emailAlt}`}>{company.emailAlt}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-[#e3ddea] px-4 py-4 text-center text-xs text-[#5c5470]">
        {company.legal}. УНП {company.unp}
      </div>
    </footer>
  );
}
