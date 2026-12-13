import Link from "next/link";
import { company } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-white text-[#270d47]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <img src="/media/logo-mark.webp" alt="" className="h-12 w-12 rounded-md object-cover" />
            <span className="text-xl font-semibold">МодернМонтаж</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-[#5c5470]">Современные электротехнические решения</p>
        </div>
        <div>
          <p className="font-semibold">Страницы</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-[#252dff]" href="/">Главная</Link></li>
            <li><Link className="hover:text-[#252dff]" href="/vse-uslugi">Услуги</Link></li>
            <li><Link className="hover:text-[#252dff]" href="/portfolio">Портфолио</Link></li>
            <li><Link className="hover:text-[#252dff]" href="/contacts">Контакты</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Контакты</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="hover:text-[#252dff]" href={`tel:${company.phoneTel}`}>+375(29) 5269503</a></li>
            <li><a className="hover:text-[#252dff]" href={`mailto:${company.email}`}>{company.email}</a></li>
            <li>{company.address}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
