"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { readUtm } from "@/components/utm-capture";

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

const channels = [
  { value: "phone", label: "Телефон" },
  { value: "telegram", label: "Telegram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "viber", label: "Viber" },
] as const;

export function LeadButton({
  kind,
  source = "header",
  className,
  children,
}: {
  kind: keyof typeof copy;
  source?: "header" | "page";
  className: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const form = copy[kind];

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          source,
          path: pathname || "/",
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          messengerType: String(data.get("channel") || "phone"),
          messengerId: String(data.get("contact") || ""),
          link: String(data.get("link") || ""),
          company: String(data.get("company") || ""),
          utm: readUtm(),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setError(result.error || "Не удалось отправить заявку.");
        return;
      }
      setSent(true);
    } catch {
      setError("Не удалось отправить заявку. Позвоните нам.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={() => { setSent(false); setError(""); setOpen(true); }}>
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
            {sent ? (
              <p className="mt-5 text-sm">Спасибо! Данные успешно отправлены.</p>
            ) : (
              <form className="mt-5 space-y-3" onSubmit={onSubmit}>
                <label className="hidden">
                  Компания
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>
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
                  <select name="channel" defaultValue="phone" className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2">
                    {channels.map((channel) => (
                      <option key={channel.value} value={channel.value}>{channel.label}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  Телефон или имя в мессенджере
                  <input name="contact" required className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2" />
                </label>
                {kind === "tender" ? (
                  <label className="block text-sm">
                    Задание на закупку (ссылка)
                    <input name="link" className="mt-1 w-full rounded-xl border border-[#e3ddea] px-3 py-2" placeholder="например: https://icetrade.by/tenders/all" />
                  </label>
                ) : null}
                <button type="submit" disabled={pending} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#252dff] text-sm font-medium text-white disabled:opacity-60">
                  {pending ? "Отправляем…" : form.submit}
                </button>
                {error ? <p className="text-sm text-[#fd4639]">{error}</p> : null}
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
