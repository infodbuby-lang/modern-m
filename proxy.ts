import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WRITE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function proxy(request: NextRequest) {
  const method = request.method.toUpperCase();
  if (WRITE_METHODS.has(method)) {
    const site = request.headers.get("sec-fetch-site");
    if (site && site !== "same-origin" && site !== "none") {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }

  const current = new URL(request.url);
  const hostHeader = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const hostname = hostHeader.split(",")[0]?.trim().split(":")[0] ?? "";
  if (hostname === "www.modernm.by") {
    const dest = new URL(`${current.pathname}${current.search}`, "https://modernm.by");
    return NextResponse.redirect(dest, 301);
  }

  if (current.pathname.length > 1 && current.pathname.endsWith("/")) {
    current.pathname = current.pathname.replace(/\/+$/, "");
    return NextResponse.redirect(current, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|media/).*)"],
};
