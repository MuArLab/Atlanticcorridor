import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, stripLocale } from "@/lib/i18n";

/** Le français n'a pas de préfixe : /contact affiche la page /fr/contact. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const first = url.pathname.split("/")[1];

  if (first === defaultLocale) {
    url.pathname = stripLocale(url.pathname);
    return NextResponse.redirect(url, 308);
  }
  if (isLocale(first)) return NextResponse.next();

  url.pathname = `/${defaultLocale}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Tout sauf l'API, les fichiers internes de Next.js et de Vercel, et les fichiers (avec extension).
  matcher: ["/((?!api/|_next/|_vercel/|.*\\.[^/]+$).*)"],
};
