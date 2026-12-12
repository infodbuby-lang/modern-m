"use client";

import Link from "next/link";
import { useState } from "react";
import { catalog, company, nav } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[#270d47] text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
          <a className="hover:text-white/80" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <span className="text-white/80">{company.addressShort}</span>
          <a className="font-medium hover:text-white/80" href={`tel:${company.phoneTel}`}>
            {company.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-b border-[#e3ddea] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="leading-tight" onClick={() => setOpen(false)}>
            <span className="block text-lg font-semibold tracking-tight text-[#270d47]">Модерн Монтаж</span>
            <span className="block text-xs text-[#5c5470]">Электромонтаж и освещение</span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Основное меню">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link href="/vse-uslugi" className="text-sm font-medium text-[#1b1430]">
                Услуги
              </Link>
              {servicesOpen ? (
                <div className="absolute top-full left-0 w-72 pt-2">
                  <div className="rounded-xl border border-[#e3ddea] bg-white p-2 shadow-lg">
                    {catalog.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-[#f6f5f8]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            {nav.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-[#1b1430]">
                {item.label}
              </Link>
            ))}
          </nav>
          <a className={`${buttonVariants()} hidden h-10 px-4 lg:inline-flex`} href={company.telegram}>
            Консультация
          </a>
          <button
            type="button"
            className="rounded-lg border border-[#e3ddea] px-3 py-2 text-sm lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            Меню
          </button>
        </div>
        {open ? (
          <nav className="border-t border-[#e3ddea] px-4 py-3 lg:hidden" aria-label="Мобильное меню">
            <p className="px-2 pb-1 text-xs font-medium tracking-wide text-[#5c5470] uppercase">Услуги</p>
            {catalog.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-2 py-2 text-sm"
                onClick={() => setOpen(false)}
              >
                {item.title}
              </Link>
            ))}
            {nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-2 py-2 text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
