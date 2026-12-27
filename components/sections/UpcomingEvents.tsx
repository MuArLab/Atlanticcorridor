import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { getUpcomingEvents } from "@/content/events";
import { getT } from "@/lib/i18n-server";

/**
 * Événements en cours ou à venir, en petits modules de même dimension :
 * bande à faire défiler sur téléphone, grille sur écran plus large.
 * Rien ne s'affiche si la liste est vide.
 */
export async function UpcomingEvents() {
  const t = await getT();
  const events = getUpcomingEvents();
  if (events.length === 0) return null;

  return (
    <section
      id="agenda"
      style={{ background: "#fff", padding: "clamp(32px, 4vw, 48px) 0 0" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
        }}
      >
        <h2
          style={{
            margin: "0 0 20px",
            fontFamily: "var(--font-fraunces), serif",
            fontWeight: 500,
            fontSize: "clamp(26px, 3vw, 34px)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          {t("Nos prochains rendez-vous")}
        </h2>
        <ul className="-mx-6 my-0 flex list-none snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pt-0 pb-2 sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] sm:gap-5 sm:overflow-visible sm:px-0">
          {events.map((event) => (
            <li
              key={event.title}
              className="w-[72vw] max-w-[380px] shrink-0 snap-start sm:w-auto"
            >
              <Link
                href={event.href}
                {...(!event.href.startsWith("/") && {
                  target: "_blank",
                  rel: "noopener",
                })}
                style={{
                  display: "block",
                  height: "100%",
                  background: "#FAF6EF",
                  borderRadius: "12px",
                  overflow: "hidden",
                  color: "#0B2545",
                  textDecoration: "none",
                }}
              >
                <Image
                  src={event.banner}
                  alt=""
                  width={960}
                  height={540}
                  sizes="380px"
                  style={{ display: "block", width: "100%", height: "auto" }}
                />
                <div style={{ padding: "14px 18px 16px" }}>
                  <h3
                    style={{
                      margin: 0,
                      fontWeight: 600,
                      fontSize: "18px",
                      lineHeight: 1.3,
                    }}
                  >
                    {event.title}
                  </h3>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: "16px",
                      lineHeight: 1.4,
                      color: "#13466B",
                    }}
                  >
                    {event.ongoing
                      ? `${t("En ce moment")} · ${t(event.dates)}`
                      : t(event.dates)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
