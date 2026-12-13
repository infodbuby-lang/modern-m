"use client";

import { useState } from "react";
import { company } from "@/lib/site";

const copy = {
  consult: {
    title: "Получить консультацию",
    text: "Заполните поля ниже и получите профессиональную консультацию бесплатно",
    submit: "Получить консультацию",
  },
  tender: {
    title: "Предложить закупку (пригласить на конкурс)",
    text: "Заполните поля ниже и мы направим конкурентное предложение",
    submit: "Пригласить",
  },
} as const;

const channels = ["Телефон", "Telegram", "WhatsApp", "Viber"] as const;

export function LeadButton({
  kind,
  className,
  children,
}: {
  kind: keyof typeof copy;
  className: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const form = copy[kind];

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      form.title,
      `Имя: ${String(data.get("name") || "")}`,
      `Email: ${String(data.get("email") || "—")}`,
      `Связь: ${String(data.get("channel") || "")} ${String(data.get("contact") || "")}`,
    ];
    const link = String(data.get("link") || "");
    if (link) lines.push(`Задание: ${link}`);
    const url = `${company.telegram}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <>
      <button type="button" className={className} onClick={() => { setSent(false); setOpen(true); }}>
        {children}
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1b1430]/50 p-4 sm:items-center" role="presentation" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`lead-${kind}`}
            className="max-h-[90vh] w-full max-w-md overflow-auto rounded-3xl bg-white p-6 text-[#270d47] shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={`lead-${kind}`} className="text-xl font-semibold">{form.title}</h2>
              <button type="button" className="text-2xl leading-none text-[#5c5470]" onClick={() => setOpen(false)} aria-label="Закрыть">
                ×
              </button>
            </div>
            <p className="mt-2 text-sm text-[#5c5470]">{form.text}</p>
            <form className="mt-5 space-y-3" onSubmit={onSubmit}>
              <label className="block text-sm">
                Как к вам обращаться
                <input name="name" required className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2" placeholder="Имя" />
              </label>
              <label className="block text-sm">
                {kind === "consult" ? "Ваш e-mail (необязательно)" : "Ваш e-mail"}
                <input name="email" type="email" required={kind === "tender"} className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2" />
              </label>
              <label className="block text-sm">
                Способ связи
                <select name="channel" className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2">
                  {channels.map((channel) => (
                    <option key={channel}>{channel}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                Телефон или имя в мессенджере
                <input name="contact" required className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2" />
              </label>
              {kind === "tender" ? (
                <>
                  <label className="block text-sm">
                    Задание на закупку (ссылка)
                    <input name="link" className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2" placeholder="например: https://icetrade.by/tenders/all" />
                  </label>
                  <p className="text-sm text-[#5c5470]">Файлы конкурсной документации можно прикрепить в открывшемся чате Telegram.</p>
                </>
              ) : null}
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#252dff] text-sm font-medium text-white">
                {form.submit}
              </button>
              {sent ? <p className="text-sm">Откройте Telegram и отправьте подготовленное сообщение.</p> : null}
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
