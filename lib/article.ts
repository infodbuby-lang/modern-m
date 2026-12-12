export function splitArticle(text: string): string[] {
  const normalized = text
    .replace(/\s+(?=✔|•)/g, "\n")
    .replace(/\s+(?=\d+\.\d+\s)/g, "\n")
    .replace(/\s+(?=\d+\.\s+[А-ЯA-Z«"])/g, "\n");

  return normalized
    .split("\n")
    .map((part) => part.trim())
    .filter(Boolean);
}
