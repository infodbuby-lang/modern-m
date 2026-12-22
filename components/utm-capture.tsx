"use client";

import { useEffect } from "react";

const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function UtmCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next: Record<string, string> = {};
    for (const key of keys) {
      const value = params.get(key)?.trim();
      if (value) next[key] = value.slice(0, 160);
    }
    if (Object.keys(next).length) sessionStorage.setItem("utm", JSON.stringify(next));
  }, []);
  return null;
}

export function readUtm() {
  const params = new URLSearchParams(window.location.search);
  let stored: Record<string, string> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem("utm") || "{}") as Record<string, string>;
  } catch {
    stored = {};
  }
  const pick = (key: (typeof keys)[number]) => params.get(key)?.trim() || stored[key] || "";
  return {
    source: pick("utm_source"),
    medium: pick("utm_medium"),
    campaign: pick("utm_campaign"),
    content: pick("utm_content"),
    term: pick("utm_term"),
  };
}
