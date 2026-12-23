export const TILDA_PROJECT = "12604699";

const pageForms: Record<string, { block: string; form: string }> = {
  "/osveshenie": { block: "rec973747441", form: "Освещение" },
  "/montazhelectro": { block: "rec973748986", form: "Главная" },
  "/electrozapravka": { block: "rec973745846", form: "Главная" },
  "/automation": { block: "rec973750091", form: "Главная" },
  "/zazemlenie": { block: "rec973751191", form: "Главная" },
  "/videonabludenie": { block: "rec973751716", form: "Главная" },
  "/portfolio": { block: "rec973764726", form: "Главная" },
  "/blog": { block: "rec973765676", form: "Главная" },
  "/wearebest": { block: "rec973766041", form: "Главная" },
};

const headerForms = {
  consult: { block: "rec973773766", form: "Главная" },
  tender: { block: "rec975486291", form: "Главная" },
} as const;

export type LeadKind = "consult" | "tender";
export type LeadSource = "header" | "page";

export type LeadPayload = {
  kind: LeadKind;
  source: LeadSource;
  path: string;
  name: string;
  email: string;
  messengerType: string;
  messengerId: string;
  link: string;
  utm: Partial<Record<"source" | "medium" | "campaign" | "content" | "term", string>>;
};

const messengerTypes = new Set(["phone", "telegram", "whatsapp", "viber"]);

export function formMeta(kind: LeadKind, source: LeadSource, path: string) {
  if (source === "page" && kind === "consult" && pageForms[path]) return pageForms[path];
  return headerForms[kind];
}

export function cleanPath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("://")) return "/";
  return path.split("?")[0]?.split("#")[0] || "/";
}

export function isMessengerType(value: string) {
  return messengerTypes.has(value);
}

export function formatLead(payload: LeadPayload, leadId: string) {
  const meta = formMeta(payload.kind, payload.source, payload.path);
  const lines = ["Содержание заявки:", `Name: ${payload.name}`];
  if (payload.email) lines.push(`Email: ${payload.email}`);
  lines.push(`messenger-type: ${payload.messengerType}`, `messenger-id: ${payload.messengerId}`);
  if (payload.link) lines.push(`Задание на закупку (ссылка): ${payload.link}`);
  lines.push("", "Дополнительная информация:", `Код заявки: ${TILDA_PROJECT}:${leadId}`, `Код блока: ${meta.block}`, `Форма: ${meta.form}`);
  const page = payload.path === "/" ? "https://modernm.by/" : `https://modernm.by${payload.path}`;
  lines.push(page);
  const utmLabels = [
    ["source", "UTM source"],
    ["medium", "UTM medium"],
    ["campaign", "UTM campaign"],
    ["content", "UTM content"],
    ["term", "UTM term"],
  ] as const;
  for (const [key, label] of utmLabels) {
    const value = payload.utm[key]?.trim();
    if (value) lines.push(`${label}: ${value}`);
  }
  lines.push("-----");
  return lines.join("\n");
}
