"use client";

import Link from "next/link";
import { useState } from "react";
import { LeadButton } from "@/components/lead-button";
const menuServices = [
  { href: "/osveshenie", title: "Освещение" },
  { href: "/montazhelectro", title: "Электромонтаж" },
  { href: "/electrozapravka", title: "Электрозаправки" },
  { href: "/automation", title: "Автоматизация" },
  { href: "/zazemlenie", title: "Заземление" },
  { href: "/videonabludenie", title: "Видеонаблюдение" },
];

const links = [
  { href: "/portfolio", label: "Портфолио" },
  { href: "/blog", label: "Блог" },
  { href: "/wearebest", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
];

const pill = "inline-flex h-10 items-center justify-center rounded-[20px] px-4 text-[14px] leading-[19.6px] font-semibold text-white";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#f3f1f6] bg-white">
      <div>
        <div className="flex h-20 w-full items-center justify-between gap-6 px-10">
          <Link href="/" className="flex h-[49px] items-center gap-2" onClick={() => setOpen(false)}>
            <img src="/media/logo-mark.webp" alt="" className="h-[49px] w-[49px] object-cover" />
            <span className="text-[22px] leading-none font-semibold tracking-tight text-[#270d47]">МодернМонтаж</span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Основное меню">
            <Link href="/" className="text-[16px] font-semibold text-[#270d47]">Главная</Link>
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <Link href="/montazhelectro" className="inline-flex items-center gap-1 text-[16px] font-semibold text-[#270d47]">
                Услуги <span aria-hidden className="text-[10px]">▼</span>
              </Link>
              {servicesOpen ? (
                <div className="absolute top-full left-0 w-56 pt-3">
                  <div className="rounded-2xl border border-[#eeeaf3] bg-white py-2 shadow-lg">
                    {menuServices.map((item) => (
                      <Link key={item.href} href={item.href} className="block px-4 py-2 text-sm text-[#270d47] hover:bg-[#f6f5f8]">
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="text-[16px] font-semibold text-[#270d47]">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <LeadButton kind="consult" className={`${pill} min-w-[172px] bg-[#fd4639]`}>Обратный звонок</LeadButton>
            <LeadButton kind="tender" className={`${pill} min-w-[206px] bg-[#252dff]`}>Пригласить на конкурс</LeadButton>
          </div>
          <button
            type="button"
            className="rounded-full border border-[#e3ddea] px-3 py-2 text-sm text-[#270d47] lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            Меню
          </button>
        </div>
        {open ? (
          <nav className="border-t border-[#f0eef3] px-4 py-3 lg:hidden" aria-label="Мобильное меню">
            <Link href="/" className="block py-2 text-sm" onClick={() => setOpen(false)}>Главная</Link>
            <Link href="/montazhelectro" className="block pt-2 text-xs text-[#5c5470]" onClick={() => setOpen(false)}>Услуги</Link>
            {menuServices.map((item) => (
              <Link key={item.href} href={item.href} className="block py-2 pl-3 text-sm" onClick={() => setOpen(false)}>
                {item.title}
              </Link>
            ))}
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="block py-2 text-sm" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <LeadButton kind="consult" className={`${pill} justify-center bg-[#fd4639]`}>Обратный звонок</LeadButton>
              <LeadButton kind="tender" className={`${pill} justify-center bg-[#252dff]`}>Пригласить на конкурс</LeadButton>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
