"use client";

import { useState } from "react";
import { company } from "@/lib/site";

const links = [
  {
    href: company.telegram,
    label: "Написать в Telegram",
    icon: "/media/icons/telegram.svg",
  },
  {
    href: `tel:${company.phoneTel}`,
    label: "Консультация",
    icon: "/media/icons/phone-widget.svg",
  },
  {
    href: company.viber,
    label: "Написать в Viber",
    icon: "/media/icons/viber.svg",
  },
];

export function MessengerWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open
        ? links.map((item) => (
            <a key={item.label} href={item.href} className="flex items-center gap-3" target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <span className="rounded-lg bg-white px-3 py-1 text-sm text-[#270d47] shadow">{item.label}</span>
              <img src={item.icon} alt="" className="size-[50px]" />
            </a>
          ))
        : null}
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Закрыть контакты" : "Написать нам"}
        onClick={() => setOpen((value) => !value)}
        className="relative size-16 overflow-hidden rounded-full shadow-lg"
      >
        <img src="/media/widget.webp" alt="" className={`size-full object-cover ${open ? "invisible" : ""}`} />
        {open ? <span className="absolute inset-0 flex items-center justify-center bg-[#270d47] text-2xl text-white">×</span> : null}
      </button>
    </div>
  );
}
