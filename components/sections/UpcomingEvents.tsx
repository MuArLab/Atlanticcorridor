import Image from "next/image";
import { getUpcomingEvents } from "@/content/events";

const serif = {
  margin: 0,
  fontFamily: "var(--font-fraunces), serif",
  fontWeight: 500,
};

/** Événements en cours ou à venir. Rien ne s'affiche si la liste est vide. */
export function UpcomingEvents() {
  const events = getUpcomingEvents();
  if (events.length === 0) return null;

  return (
    <section
      id="agenda"
      style={{ background: "#fff", padding: "clamp(40px, 5vw, 64px) 0 0" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        <h2
          style={{
            ...serif,
            fontSize: "clamp(30px, 4vw, 46px)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          Nos prochains rendez-vous
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "24px",
          }}
        >
          {events.map((event) => (
            <article
              key={event.title}
              style={{
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                background: "#FAF6EF",
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              {/* Affiche entière ; le fond flouté comble l'écart entre les formats. */}
              <a
                href={event.poster.src}
                target="_blank"
                rel="noopener"
                aria-label={`Voir l’affiche en grand : ${event.title}`}
                style={{
                  position: "relative",
                  display: "block",
                  aspectRatio: "4 / 5",
                  overflow: "hidden",
                  background: "#0B2545",
                }}
              >
                <Image
                  src={event.poster.src}
                  alt=""
                  fill
                  sizes="64px"
                  style={{
                    objectFit: "cover",
                    filter: "blur(24px) brightness(0.7)",
                    transform: "scale(1.2)",
                  }}
                />
                <Image
                  src={event.poster.src}
                  alt={event.poster.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 580px"
                  style={{ objectFit: "contain" }}
                />
              </a>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "clamp(22px, 2.6vw, 32px)",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontWeight: 600,
                    fontSize: "19px",
                    lineHeight: 1.4,
                    color: "#13466B",
                  }}
                >
                  {event.ongoing ? `En ce moment, ${event.dates}` : event.dates}
                </p>
                <h3
                  style={{
                    ...serif,
                    fontSize: "clamp(26px, 2.6vw, 32px)",
                    lineHeight: 1.15,
                  }}
                >
                  {event.title}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.6 }}>{event.summary}</p>
                {event.notice && (
                  <p style={{ margin: 0, lineHeight: 1.55, fontWeight: 600 }}>
                    {event.notice.text}
                  </p>
                )}
                <a
                  href={event.link.href}
                  target="_blank"
                  rel="noopener"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "48px",
                    padding: "0 22px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    textDecoration: "none",
                    boxSizing: "border-box",
                    background: "#0B2545",
                    color: "#fff",
                  }}
                >
                  {event.link.label}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
