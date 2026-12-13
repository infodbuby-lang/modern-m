"use client";

import { useState } from "react";
import { company } from "@/lib/site";

const links = [
  {
    href: company.telegram,
    label: "Написать в Telegram",
    color: "#1d98dc",
    icon: (
      <svg viewBox="0 0 100 100" className="size-8" aria-hidden>
        <path
          fill="#1d98dc"
          d="M50 100c27.6 0 50-22.4 50-50S77.6 0 50 0 0 22.4 0 50s22.4 50 50 50Zm22-68.1s-4.2-2.6-4.2-2.6c-3.4 1.4-6.9 2.9-10.5 4.3-11 4.5-22.4 9.2-32.2 13.7-5.3 1.9-2.2 3.9-2.2 3.9l8.4 2.6c3.8 1.1 5.9-.1 5.9-.1l18-12.2c6.4-4.4 4.9-.8 3.3.8L39.1 55.1c-2 1.8-1 3.3-.1 4.1 2.5 2.2 8.8 6.4 11.6 8.2.7.4 1.2.8 1.3.8.6.5 4.1 2.8 6.4 2.3 2.3-.5 2.6-3.5 2.6-3.5l3.1-20.2c.4-3.5 1-6.9 1.4-9.6.4-2.5.7-4.5.8-5.3Z"
        />
      </svg>
    ),
  },
  {
    href: `tel:${company.phoneTel}`,
    label: "Консультация",
    color: "#111111",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path
          fill="currentColor"
          d="M7.2 3.6c.4-.4 1-.5 1.5-.3l2.2.9c.5.2.8.7.8 1.2l-.3 2.2c0 .5-.3.9-.7 1.1l-1.2.6a12 12 0 0 0 5.6 5.6l.6-1.2c.2-.4.6-.7 1.1-.7l2.2-.3c.5 0 1 .3 1.2.8l.9 2.2c.2.5.1 1.1-.3 1.5l-1.5 1.5c-.4.4-1 .6-1.6.5C10.2 19.8 4.2 13.8 3.1 6.7c-.1-.6.1-1.2.5-1.6L7.2 3.6Z"
        />
      </svg>
    ),
  },
  {
    href: company.viber,
    label: "Написать в Viber",
    color: "#7360f2",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path
          fill="currentColor"
          d="M12.2 3C7.4 3 4 6.2 4 10.6c0 2.3 1.1 4.4 2.9 5.8l-.5 3.1 3.2-1.7c.8.2 1.6.4 2.6.4 4.8 0 8.2-3.2 8.2-7.6S17 3 12.2 3Zm.2 11.6c-1.8 0-3.5-1-4.5-2.5-.2-.3 0-.6.3-.7l1.1-.5c.3-.1.6 0 .7.3.3.6.8 1 1.4 1.2.2.1.5 0 .6-.2l.7-1.4c.1-.3.4-.4.7-.3l1.5.6c.3.1.4.4.3.7-.4 1.2-1.4 2.8-3.8 2.8Z"
        />
      </svg>
    ),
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
              <span className="flex size-[52px] items-center justify-center rounded-full bg-white shadow" style={{ color: item.color }}>
                {item.icon}
              </span>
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
