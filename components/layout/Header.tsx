"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { site } from "@/content/site";
import type { UiText } from "@/content/translations-ui";
import { useLocale, useT } from "@/lib/i18n-client";
import { localeNames, locales, localizePath, stripLocale } from "@/lib/i18n";

export function Header() {
  const t = useT();
  const locale = useLocale();
  const pathname = stripLocale(usePathname());
  const menu = useRef<HTMLDetailsElement>(null);
  const inExpertises = site.nav.expertises.some(
    (item) => item.href === pathname,
  );

  // Le menu Expertises se ferme au clic en dehors, avec Échap et après navigation.
  useEffect(() => {
    const close = () => menu.current?.removeAttribute("open");
    const onClick = (event: MouseEvent) => {
      if (!menu.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      close();
      menu.current.querySelector("summary")?.focus();
    };
    close();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  const link = (item: { href: string; label: UiText }) => (
    <Link
      key={item.href}
      href={item.href}
      className="nav-link"
      aria-current={pathname === item.href ? "page" : undefined}
    >
      {t(item.label)}
    </Link>
  );

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" aria-label={t("Atlantic Corridor, accueil")}>
          <Image
            src="/images/logos/logo-primary.png"
            alt="Atlantic Corridor"
            width={801}
            height={158}
            sizes="230px"
            loading="eager"
            className="site-logo"
          />
        </Link>
        <nav aria-label={t("Menu principal")} className="site-nav">
          {site.nav.primary.map(link)}
          <details ref={menu} style={{ position: "relative" }}>
            <summary className={inExpertises ? "nav-link active" : "nav-link"}>
              {t(site.nav.expertisesLabel)}
              <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                <path
                  d="M1 1.5l5 5 5-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </summary>
            <div className="nav-menu">{site.nav.expertises.map(link)}</div>
          </details>
          {site.nav.secondary.map(link)}
        </nav>
        <div className="header-end">
          <nav aria-label={t("Choisir la langue")} className="languages">
            {/* Liens simples : changer de langue recharge toute la page. */}
            {locales.map((code) => (
              <a
                key={code}
                href={localizePath(pathname, code)}
                hrefLang={code}
                lang={code}
                aria-label={localeNames[code]}
                aria-current={code === locale ? "true" : undefined}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </nav>
          <Link href={site.nav.cta.href} className="devis">
            {t(site.nav.cta.label)}
          </Link>
        </div>
      </div>
    </header>
  );
}
