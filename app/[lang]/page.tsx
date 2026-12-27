import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { UpcomingEvents } from "@/components/sections/UpcomingEvents";
import { Waves } from "@/components/ui/Waves";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: {
      absolute:
        "Atlantic Corridor : communication, tourisme et événementiel à Dakhla",
    },
    description:
      "Communication, tourisme, événementiel, voyage et conseil, de Dakhla à Las Palmas, partout au Maroc et vers l’Afrique.",
    path: "/",
  });

/** Page régénérée chaque heure pour retirer les événements passés. */
export const revalidate = 3600;

export default async function HomePage() {
  const t = await getT();
  return (
    <>
      <section
        id="accueil"
        className="hero"
        style={{ position: "relative", background: "#ABCDE7" }}
      >
        <Image
          width={2400}
          height={1600}
          className="hero-photo"
          src="/images/ouverture-kitesurf.jpg"
          alt={t(
            "Kitesurfeur glissant sur une eau calme, son aile déployée dans le ciel",
          )}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <Waves
          layers={[
            ["#1B8A9A", 0.55],
            ["#13466B", 0.85],
            ["#EBDDC3", 1],
            ["#fff", 1],
          ]}
          position="bottom"
        />
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            boxSizing: "border-box",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            paddingTop: "clamp(40px, 6vw, 84px)",
            paddingRight: "24px",
            paddingBottom: 0,
            paddingLeft: "24px",
          }}
        >
          <h1
            style={{
              margin: 0,
              maxWidth: "10.6em",
              textWrap: "balance",
              fontFamily: "var(--font-fraunces), serif",
              fontWeight: 500,
              fontSize: "clamp(38px, 5vw, 64px)",
              lineHeight: 1.03,
              letterSpacing: "-0.03em",
            }}
          >
            {t("Vos idées prennent forme. Vos projets prennent de l’ampleur.")}
          </h1>
          <p
            style={{
              margin: 0,
              maxWidth: "520px",
              fontSize: "20px",
              lineHeight: 1.5,
            }}
          >
            {t(
              "Communication, tourisme et événementiel, de Dakhla à Las Palmas, partout au Maroc et vers l’Afrique.",
            )}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/contact?type=devis"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "52px",
                padding: "0 26px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "17px",
                textDecoration: "none",
                boxSizing: "border-box",
                background: "#C98B3C",
                color: "#0B2545",
              }}
            >
              {t("Demander un devis")}
            </Link>
            <a
              href="https://wa.me/212661245844"
              target="_blank"
              rel="noopener"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "52px",
                padding: "0 26px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "17px",
                textDecoration: "none",
                boxSizing: "border-box",
                background: "#fff",
                color: "#0B2545",
              }}
            >
              {t("Écrire sur WhatsApp")}
            </a>
          </div>
        </div>
      </section>
      <UpcomingEvents />
      <section
        id="territoire"
        style={{
          position: "relative",
          marginTop: "-2px",
          background: "#fff",
          padding: "clamp(56px, 8vw, 100px) 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: "1 1 340px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                fontSize: "clamp(30px, 4vw, 46px)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                textWrap: "balance",
              }}
            >
              {t(
                "Un corridor entre le Sud du Maroc, les Canaries et l’Afrique",
              )}
            </h2>
            <p style={{ margin: 0, lineHeight: 1.6 }}>
              {t(
                "Notre siège est à Dakhla. Nos équipes interviennent partout au Maroc comme à l’étranger, et surtout le long de cet axe atlantique.",
              )}
            </p>
            <ul
              style={{
                listStyle: "disc",
                margin: 0,
                paddingLeft: "22px",
                lineHeight: 1.9,
              }}
            >
              <li>
                {t("Es-Smara, Laâyoune et Dakhla, au cœur du Sud du Royaume")}
              </li>
              <li>{t("Las Palmas, aux Canaries, face à nos côtes")}</li>
              <li>{t("L’Afrique, dans le prolongement du corridor")}</li>
              <li>{t("Le reste du Maroc et l’étranger, selon vos projets")}</li>
            </ul>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <svg
              viewBox="0 0 600 550"
              role="img"
              aria-label={t(
                "Carte du corridor reliant Es-Smara, Laâyoune, Dakhla et Las Palmas, ouvert vers le nord du Maroc et l’Afrique",
              )}
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                borderRadius: "12px",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              <rect width={600} height={550} fill="#13466B" />
              <polygon
                points="456,-22 448,0 452,48 432,92 388,132 324,156 304,194 260,238 244,286 204,341 188,392 158,471 188,524 196,572 600,572 600,-22"
                fill="#EBDDC3"
              />
              <polyline
                points="456,-22 448,0 452,48 432,92 388,132 324,156 304,194 260,238 244,286 204,341 188,392 158,471 188,524 196,572"
                fill="none"
                stroke="#fff"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <g fill="#EBDDC3">
                <ellipse cx={216} cy={156} rx="11" ry="11" />
                <ellipse cx={176} cy={143} rx="16" ry="9" />
                <ellipse cx={278} cy={136} rx="8" ry="18" />
                <ellipse cx={296} cy={108} rx="8" ry="11" />
                <ellipse cx={124} cy={123} rx="6" ry="11" />
                <ellipse cx={150} cy={150} rx="6" ry="6" />
                <ellipse cx={120} cy={165} rx="7" ry="5" />
              </g>
              <g
                fill="none"
                stroke="#C98B3C"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M373 209 L312 191 L203 342" />
                <path
                  d="M223 149 Q267 141 312 191M223 149 Q177 245 203 342"
                  strokeDasharray="3 14"
                />
              </g>
              <g
                fill="none"
                stroke="#1B8A9A"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M389 183 Q453 110 520 50M494 54L520 50L524 76" />
                <path d="M229 368 Q330 420 440 480M416 484L440 480L432 456" />
              </g>
              <circle cx={373} cy={209} r={15} fill="#fff" />
              <circle cx={373} cy={209} r={9} fill="#C98B3C" />
              <circle cx={312} cy={191} r={15} fill="#fff" />
              <circle cx={312} cy={191} r={9} fill="#C98B3C" />
              <circle cx={223} cy={149} r={15} fill="#fff" />
              <circle cx={223} cy={149} r={9} fill="#C98B3C" />
              <circle cx={203} cy={342} r={19} fill="#fff" />
              <circle cx={203} cy={342} r={13} fill="#0B2545" />
              <text
                x={397}
                y={221}
                textAnchor="start"
                fill="#0B2545"
                fontSize="26"
                fontWeight="600"
              >
                Es-Smara
              </text>
              <text
                x={318}
                y={258}
                textAnchor="start"
                fill="#0B2545"
                fontSize="26"
                fontWeight="600"
              >
                {t("Laâyoune")}
              </text>
              <text
                x={184}
                y={195}
                textAnchor="end"
                fill="#fff"
                fontSize="26"
                fontWeight="600"
              >
                Las Palmas
              </text>
              <text
                x={175}
                y={346}
                textAnchor="end"
                fill="#fff"
                fontSize="32"
                fontWeight="600"
              >
                Dakhla
              </text>
              <text
                x={175}
                y={374}
                textAnchor="end"
                fill="#fff"
                fontSize="22"
                fontWeight="500"
              >
                {t("notre siège")}
              </text>
              <text
                x={588}
                y={112}
                textAnchor="end"
                fill="#0B2545"
                fontSize="26"
                fontWeight="600"
              >
                {t("Tout")}
              </text>
              <text
                x={588}
                y={142}
                textAnchor="end"
                fill="#0B2545"
                fontSize="26"
                fontWeight="600"
              >
                {t("le Maroc")}
              </text>
              <text
                x={588}
                y={520}
                textAnchor="end"
                fill="#0B2545"
                fontSize="26"
                fontWeight="600"
              >
                {t("Afrique")}
              </text>
              <text
                x={40}
                y={480}
                textAnchor="start"
                fill="#CDE8EC"
                fontSize="24"
                fontWeight="500"
              >
                {t("Océan")}
              </text>
              <text
                x={40}
                y={508}
                textAnchor="start"
                fill="#CDE8EC"
                fontSize="24"
                fontWeight="500"
              >
                {t("Atlantique")}
              </text>
            </svg>
          </div>
        </div>
      </section>
      <section
        id="expertises"
        style={{ background: "#FAF6EF", padding: "clamp(56px, 8vw, 100px) 0" }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-fraunces), serif",
              fontWeight: 500,
              fontSize: "clamp(30px, 4vw, 46px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            {t("Cinq expertises au service de vos projets")}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
            <article
              style={{
                flex: "1 1 300px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-communication.jpg"
                alt={t(
                  "Bureau de création avec appareil photo, tablette et supports de communication",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <div
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontFamily: "var(--font-fraunces), serif",
                    fontSize: "25px",
                  }}
                >
                  {t("Communication")}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                  {t(
                    "Construire votre image, faire connaître votre activité et donner de la visibilité à vos projets.",
                  )}
                </p>
                <Link
                  href="/communication"
                  style={{
                    fontWeight: 600,
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    color: "#13466B",
                    textDecoration: "underline",
                  }}
                >
                  {t("En savoir plus")}
                </Link>
              </div>
            </article>
            <article
              style={{
                flex: "1 1 300px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-tourisme.jpg"
                alt={t("Visiteurs réunis le soir autour d’un feu de camp")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <div
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontFamily: "var(--font-fraunces), serif",
                    fontSize: "25px",
                  }}
                >
                  {t("Tourisme")}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                  {t(
                    "Valoriser les destinations et concevoir des expériences qui révèlent leur identité.",
                  )}
                </p>
                <Link
                  href="/tourisme"
                  style={{
                    fontWeight: 600,
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    color: "#13466B",
                    textDecoration: "underline",
                  }}
                >
                  {t("En savoir plus")}
                </Link>
              </div>
            </article>
            <article
              style={{
                flex: "1 1 300px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-evenementiel.jpg"
                alt={t(
                  "Scène du 18e congrès mondial des plus belles baies du monde",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <div
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontFamily: "var(--font-fraunces), serif",
                    fontSize: "25px",
                  }}
                >
                  {t("Événementiel")}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                  {t(
                    "Imaginer et organiser des événements qui rassemblent, marquent les esprits et créent des rencontres.",
                  )}
                </p>
                <Link
                  href="/evenementiel"
                  style={{
                    fontWeight: 600,
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    color: "#13466B",
                    textDecoration: "underline",
                  }}
                >
                  {t("En savoir plus")}
                </Link>
              </div>
            </article>
            <article
              style={{
                flex: "1 1 300px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-voyage.jpg"
                alt={t("Voyageur avec sa valise dans un aéroport")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <div
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontFamily: "var(--font-fraunces), serif",
                    fontSize: "25px",
                  }}
                >
                  {t("Voyage")}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                  {t(
                    "Préparer des séjours et déplacements sur mesure, pour les groupes comme pour les professionnels.",
                  )}
                </p>
                <Link
                  href="/voyage"
                  style={{
                    fontWeight: 600,
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    color: "#13466B",
                    textDecoration: "underline",
                  }}
                >
                  {t("En savoir plus")}
                </Link>
              </div>
            </article>
            <article
              style={{
                flex: "1 1 300px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-conseil.jpg"
                alt={t("Bureau de conseil avec vue sur la côte")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <div
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    fontFamily: "var(--font-fraunces), serif",
                    fontSize: "25px",
                  }}
                >
                  {t("Conseil")}
                </h3>
                <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                  {t(
                    "Vous aider à structurer votre projet, définir vos priorités et développer vos partenariats.",
                  )}
                </p>
                <Link
                  href="/conseil"
                  style={{
                    fontWeight: 600,
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    color: "#13466B",
                    textDecoration: "underline",
                  }}
                >
                  {t("En savoir plus")}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section style={{ padding: "clamp(56px, 8vw, 100px) 0" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-fraunces), serif",
              fontWeight: 500,
              fontSize: "clamp(30px, 4vw, 46px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            {t("De la conception à la réalisation")}
          </h2>
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "36px",
            }}
          >
            <li
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <svg
                viewBox="0 0 104 104"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                style={{ width: "88px", height: "88px" }}
              >
                <path
                  d="M20 26h64a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H50L32 92V76H20a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8Z"
                  fill="#1B8A9A"
                />
                <path
                  d="M30 44h44M30 58h28"
                  stroke="#fff"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "25px",
                }}
              >
                {t("Écoute")}
              </h3>
              <p style={{ margin: 0, lineHeight: 1.6, color: "#4A5A6A" }}>
                {t(
                  "Nous partons de vos objectifs, de votre public et de votre budget.",
                )}
              </p>
            </li>
            <li
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <svg
                viewBox="0 0 104 104"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                style={{ width: "88px", height: "88px" }}
              >
                <rect
                  x={20}
                  y={10}
                  width={64}
                  height={84}
                  rx="6"
                  fill="#E9B565"
                />
                <path
                  d="M34 34h36M34 50h36M34 66h18"
                  stroke="#0B2545"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M62 78l10 10 20-24"
                  fill="none"
                  stroke="#C98B3C"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "25px",
                }}
              >
                {t("Proposition")}
              </h3>
              <p style={{ margin: 0, lineHeight: 1.6, color: "#4A5A6A" }}>
                {t(
                  "Vous recevez une offre adaptée, avec des prestations clairement définies.",
                )}
              </p>
            </li>
            <li
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <svg
                viewBox="0 0 104 104"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                style={{ width: "88px", height: "88px" }}
              >
                <path
                  d="M22 94V12"
                  stroke="#0B2545"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path d="M26 16 H88 L74 36 L88 56 H26Z" fill="#C98B3C" />
                <path
                  d="M8 94h76"
                  stroke="#1B8A9A"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "25px",
                }}
              >
                {t("Mise en œuvre")}
              </h3>
              <p style={{ margin: 0, lineHeight: 1.6, color: "#4A5A6A" }}>
                {t(
                  "Nous coordonnons les intervenants et suivons chaque étape sur place.",
                )}
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section
        aria-label={t("Le Sud en image")}
        style={{ position: "relative", height: "clamp(380px, 50vw, 760px)" }}
      >
        <Image
          width={2400}
          height={1600}
          src="/images/bandeau-desert.jpg"
          alt={t(
            "Flamants roses dans une plaine désertique, devant une colline ocre",
          )}
          style={{
            position: "absolute",
            left: 0,
            top: "2px",
            width: "100%",
            height: "calc(100% - 4px)",
            objectFit: "cover",
            objectPosition: "50% 45%",
          }}
          sizes="100vw"
        />
        <Waves
          layers={[
            ["#C98B3C", 0.6],
            ["#1B8A9A", 0.75],
            ["#EBDDC3", 1],
            ["#fff", 1],
          ]}
          position="top"
        />
        <Waves
          layers={[
            ["#1B8A9A", 0.55],
            ["#13466B", 0.85],
            ["#EBDDC3", 1],
            ["#fff", 1],
          ]}
          position="bottom"
        />
      </section>
      <section
        id="projets"
        style={{
          position: "relative",
          marginTop: "-2px",
          background: "#fff",
          padding: "clamp(56px, 8vw, 100px) 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-fraunces), serif",
              fontWeight: 500,
              fontSize: "clamp(30px, 4vw, 46px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            {t("Quelques-unes de nos réalisations")}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px" }}>
            <article
              style={{
                flex: "1 1 280px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Image
                width={1400}
                height={788}
                src="/images/projet-congres-baies.jpg"
                alt={t(
                  "Participants devant le palais des congrès de Dakhla, tapis rouge et drapeaux marocains",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                  objectPosition: "60% 50%",
                  borderRadius: "12px",
                  marginBottom: "4px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "23px",
                  lineHeight: 1.25,
                  textWrap: "balance",
                }}
              >
                {t("18e Congrès mondial des plus belles baies du monde")}
              </h3>
              <p
                style={{
                  margin: 0,
                  lineHeight: 1.5,
                  fontWeight: 600,
                  color: "#13466B",
                }}
              >
                {t("260 participants de 42 pays, 4 jours à Dakhla")}
              </p>
              <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                {t(
                  "Pour le Comité international des plus belles baies du monde et le Conseil de la région Dakhla-Oued Eddahab.",
                )}
              </p>
              <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                {t(
                  "Organisation complète, de la conception à l’accueil des participants.",
                )}
              </p>
            </article>
            <article
              style={{
                flex: "1 1 280px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Image
                width={804}
                height={536}
                src="/images/projet-smara-invest.jpg"
                alt={t("Table ronde sur la scène de Smara Invest Expérience")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                  objectPosition: "50% 50%",
                  borderRadius: "12px",
                  marginBottom: "4px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "23px",
                  lineHeight: 1.25,
                  textWrap: "balance",
                }}
              >
                Smara Invest Expérience
              </h3>
              <p
                style={{
                  margin: 0,
                  lineHeight: 1.5,
                  fontWeight: 600,
                  color: "#13466B",
                }}
              >
                {t("120 participants, 4 jours à Es-Smara")}
              </p>
              <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                {t("En partenariat avec la province d’Es-Smara.")}
              </p>
              <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                {t(
                  "Organisation complète, de la conception à l’accueil des participants.",
                )}
              </p>
            </article>
            <article
              style={{
                flex: "1 1 280px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Image
                width={1400}
                height={1050}
                src="/images/projet-peche.jpg"
                alt={t(
                  "Arche d’arrivée et tentes de la compétition de pêche sur la plage",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                  objectPosition: "50% 25%",
                  borderRadius: "12px",
                  marginBottom: "4px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontFamily: "var(--font-fraunces), serif",
                  fontSize: "23px",
                  lineHeight: 1.25,
                  textWrap: "balance",
                }}
              >
                {t("3e Compétition internationale de pêche touristique")}
              </h3>
              <p
                style={{
                  margin: 0,
                  lineHeight: 1.5,
                  fontWeight: 600,
                  color: "#13466B",
                }}
              >
                {t("260 participants, 4 jours à Dakhla")}
              </p>
              <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                {t(
                  "Pour le Conseil provincial du tourisme de Dakhla-Oued Eddahab.",
                )}
              </p>
              <p style={{ margin: 0, lineHeight: 1.55, color: "#4A5A6A" }}>
                {t(
                  "Organisation complète, de la conception à l’accueil des participants.",
                )}
              </p>
            </article>
          </div>
        </div>
      </section>
      <section
        id="apropos"
        style={{ background: "#FAF6EF", padding: "clamp(56px, 8vw, 100px) 0" }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div style={{ flex: "1 1 420px" }}>
            <Image
              width={1326}
              height={884}
              src="/images/equipe-raid-2025.jpg"
              alt={t(
                "Les équipes du Raid Tanja Lagouira 2025 préparant les véhicules avant le départ",
              )}
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "3 / 2",
                objectFit: "cover",
                borderRadius: "12px",
              }}
              sizes="(max-width: 760px) 100vw, 720px"
            />
          </div>
          <div
            style={{
              flex: "1 1 380px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                fontSize: "clamp(30px, 4vw, 46px)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                textWrap: "balance",
              }}
            >
              {t("Une équipe présente à chaque étape")}
            </h2>
            <p style={{ margin: 0, lineHeight: 1.6 }}>
              {t(
                "Nous contribuons au rayonnement des territoires avec une communication cohérente, des événements fédérateurs et des expériences porteuses de sens.",
              )}
            </p>
            <ul
              style={{
                listStyle: "disc",
                margin: 0,
                paddingLeft: "22px",
                lineHeight: 1.9,
              }}
            >
              <li>{t("Une proposition adaptée à chaque client")}</li>
              <li>{t("Des prestations et un budget clairement définis")}</li>
              <li>{t("Une coordination attentive des intervenants")}</li>
              <li>{t("Un suivi à chaque étape")}</li>
            </ul>
          </div>
        </div>
      </section>
      <div style={{ background: "#FAF6EF", marginBottom: "-1px" }}>
        <Waves
          layers={[
            ["#EBDDC3", 1],
            ["#1B8A9A", 0.8],
            ["#13466B", 1],
            ["#0B2545", 1],
          ]}
        />
      </div>
      <section
        id="contact"
        style={{
          background: "#0B2545",
          color: "#fff",
          padding: "clamp(56px, 8vw, 100px) 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-fraunces), serif",
              fontWeight: 500,
              fontSize: "clamp(30px, 4vw, 46px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            {t("Vous avez un projet\u00A0? Parlons-en.")}
          </h2>
          <p style={{ margin: 0, fontSize: "19px", lineHeight: 1.6 }}>
            +212 661 24 58 44
            <br />
            contact@atlanticcorridor.ma
            <br />
            {t("Siège\u00A0: Dakhla, Maroc")}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/contact?type=devis"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "52px",
                padding: "0 26px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "17px",
                textDecoration: "none",
                boxSizing: "border-box",
                background: "#C98B3C",
                color: "#0B2545",
              }}
            >
              {t("Demander un devis")}
            </Link>
            <a
              href="https://wa.me/212661245844"
              target="_blank"
              rel="noopener"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "52px",
                padding: "0 26px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "17px",
                textDecoration: "none",
                boxSizing: "border-box",
                background: "#fff",
                color: "#0B2545",
              }}
            >
              {t("Écrire sur WhatsApp")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
