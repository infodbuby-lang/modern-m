import { cleanPath, formatLead, isMessengerType, type LeadKind, type LeadPayload, type LeadSource } from "@/lib/lead";

const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "Слишком много заявок. Попробуйте позже." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Некорректная заявка." }, { status: 400 });
  }

  if (text(body.company, 80)) return Response.json({ ok: true });

  const kind: LeadKind = body.kind === "tender" ? "tender" : "consult";
  const source: LeadSource = body.source === "page" ? "page" : "header";
  const messengerType = text(body.messengerType, 20).toLowerCase();
  const payload: LeadPayload = {
    kind,
    source,
    path: cleanPath(text(body.path, 200) || "/"),
    name: text(body.name, 120),
    email: text(body.email, 160),
    messengerType,
    messengerId: text(body.messengerId, 120),
    link: text(body.link, 400),
    utm: {
      source: text((body.utm as Record<string, unknown> | undefined)?.source, 120),
      medium: text((body.utm as Record<string, unknown> | undefined)?.medium, 120),
      campaign: text((body.utm as Record<string, unknown> | undefined)?.campaign, 160),
      content: text((body.utm as Record<string, unknown> | undefined)?.content, 160),
      term: text((body.utm as Record<string, unknown> | undefined)?.term, 160),
    },
  };

  if (!payload.name || !payload.messengerId || !isMessengerType(messengerType)) {
    return Response.json({ ok: false, error: "Заполните имя и способ связи." }, { status: 400 });
  }
  if (kind === "tender" && !payload.email) {
    return Response.json({ ok: false, error: "Укажите e-mail." }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return Response.json({ ok: false, error: "Уведомления временно недоступны." }, { status: 503 });
  }

  const leadId = String(Date.now()).slice(-10);
  const message = formatLead(payload, leadId);
  const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: message, disable_web_page_preview: true }),
  });
  const result = (await telegram.json()) as { ok?: boolean };
  if (!telegram.ok || !result.ok) {
    return Response.json({ ok: false, error: "Не удалось отправить заявку. Позвоните нам." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
