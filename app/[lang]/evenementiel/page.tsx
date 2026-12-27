import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { Waves } from "@/components/ui/Waves";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Événementiel",
    description:
      "Congrès, salons, événements sportifs et culturels, du concept initial à l’accueil des participants.",
    path: "/evenementiel",
  });

export default async function EvenementielPage() {
  const t = await getT();
  return (
    <>
      <section
        style={{
          position: "relative",
          background:
            "linear-gradient(120deg, #0B2545 0%, #13466B 60%, #17718A 100%)",
          color: "#fff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            alignItems: "center",
            paddingTop: "clamp(44px, 6vw, 84px)",
            paddingRight: "24px",
            paddingBottom: "clamp(110px, 15vw, 200px)",
            paddingLeft: "24px",
          }}
        >
          <div
            style={{
              flex: "1 1 420px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: "22px",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                fontSize: "clamp(36px, 4.6vw, 58px)",
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                textWrap: "balance",
              }}
            >
              {t("Des événements pensés dans les détails.")}
            </h1>
            <p
              style={{
                margin: 0,
                maxWidth: "620px",
                fontSize: "19px",
                lineHeight: 1.55,
              }}
            >
              {t(
                "Nous concevons et coordonnons vos événements professionnels, institutionnels, culturels et sportifs.",
              )}
            </p>
            <p
              style={{
                margin: 0,
                maxWidth: "620px",
                fontSize: "19px",
                lineHeight: 1.55,
              }}
            >
              {t(
                "Du concept initial à l’accueil des participants, nous organisons chaque composante pour une expérience fluide et soignée.",
              )}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link
                href="/contact?type=devis&service=evenementiel"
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
                  textAlign: "center",
                  lineHeight: 1.25,
                  boxSizing: "border-box",
                  background: "#C98B3C",
                  color: "#0B2545",
                }}
              >
                {t("Demander un devis événementiel")}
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
                  textAlign: "center",
                  lineHeight: 1.25,
                  boxSizing: "border-box",
                  background: "#fff",
                  color: "#0B2545",
                }}
              >
                {t("Écrire sur WhatsApp")}
              </a>
            </div>
          </div>
          <div style={{ flex: "1 1 400px", minWidth: 0 }}>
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
                borderRadius: "12px",
              }}
              sizes="(max-width: 760px) 100vw, 720px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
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
            {t("Nos prestations")}
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              columnGap: "56px",
            }}
          >
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Congrès, conférences, forums et séminaires")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Salons, expositions et stands")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Lancements de produits et inaugurations")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Rencontres professionnelles et rendez-vous B2B")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Événements sportifs et culturels")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Dîners de gala et cérémonies")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t("Scénographie, décoration et signalétique")}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t(
                "Coordination technique\u00A0: scène, sonorisation, éclairage et écrans",
              )}
            </li>
            <li
              style={{
                padding: "18px 0",
                borderTop: "1px solid #EBDDC3",
                fontSize: "19px",
                lineHeight: 1.45,
              }}
            >
              {t(
                "Accueil, transferts, hébergement et coordination des prestataires",
              )}
            </li>
          </ul>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          marginTop: "-2px",
          background: "#FAF6EF",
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
            {t("Ils nous ont fait confiance")}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px" }}>
            <article
              style={{
                flex: "1 1 280px",
                maxWidth: "590px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Image
                width={1400}
                height={788}
                src="/images/projet-congres-baies.jpg"
                alt={t("Participants devant le palais des congrès de Dakhla")}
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
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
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
            </article>
            <article
              style={{
                flex: "1 1 280px",
                maxWidth: "590px",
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
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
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
            </article>
            <article
              style={{
                flex: "1 1 280px",
                maxWidth: "590px",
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
                  "Arche et tentes de la compétition de pêche sur la plage",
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
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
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
            </article>
          </div>
          <Link
            href="/projets"
            style={{
              fontWeight: 600,
              minHeight: "44px",
              display: "inline-flex",
              alignItems: "center",
              color: "#13466B",
            }}
          >
            {t("Voir nos réalisations")}
          </Link>
        </div>
      </section>
      <section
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
        style={{
          position: "relative",
          marginTop: "-2px",
          background: "#FAF6EF",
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
            {t("Nos autres expertises")}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            <Link
              href="/communication"
              style={{
                flex: "1 1 230px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                color: "#0B2545",
                textDecoration: "none",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-communication.jpg"
                alt=""
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <span
                style={{
                  display: "block",
                  padding: "18px 20px",
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "22px",
                }}
              >
                {t("Communication")}
              </span>
            </Link>
            <Link
              href="/tourisme"
              style={{
                flex: "1 1 230px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                color: "#0B2545",
                textDecoration: "none",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-tourisme.jpg"
                alt=""
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <span
                style={{
                  display: "block",
                  padding: "18px 20px",
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "22px",
                }}
              >
                {t("Tourisme")}
              </span>
            </Link>
            <Link
              href="/voyage"
              style={{
                flex: "1 1 230px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                color: "#0B2545",
                textDecoration: "none",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-voyage.jpg"
                alt=""
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <span
                style={{
                  display: "block",
                  padding: "18px 20px",
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "22px",
                }}
              >
                {t("Voyage")}
              </span>
            </Link>
            <Link
              href="/conseil"
              style={{
                flex: "1 1 230px",
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                color: "#0B2545",
                textDecoration: "none",
              }}
            >
              <Image
                width={1400}
                height={933}
                src="/images/expertise-conseil.jpg"
                alt=""
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "3 / 2",
                  objectFit: "cover",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <span
                style={{
                  display: "block",
                  padding: "18px 20px",
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "22px",
                }}
              >
                {t("Conseil")}
              </span>
            </Link>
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
            {t("Demander un devis événementiel")}
          </h2>
          <p
            style={{
              margin: 0,
              maxWidth: "640px",
              fontSize: "19px",
              lineHeight: 1.6,
            }}
          >
            {t(
              "Présentez-nous votre besoin. Nous vous recontacterons pour préciser votre projet et vous proposer un accompagnement adapté.",
            )}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/contact?type=devis&service=evenementiel"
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
                textAlign: "center",
                lineHeight: 1.25,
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
                textAlign: "center",
                lineHeight: 1.25,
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
