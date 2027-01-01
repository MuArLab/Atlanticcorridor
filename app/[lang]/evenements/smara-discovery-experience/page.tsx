import type { CSSProperties } from "react";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { Waves } from "@/components/ui/Waves";
import { site } from "@/content/site";
import type { Text } from "@/content/translations";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Smara Discovery Experience",
    description:
      "Smara Discovery Experience, du 19 au 22 mars 2027 à Es-Smara : quatre jours entre astronomie, gravures rupestres et désert, pour la presse et les professionnels du voyage.",
    path: "/evenements/smara-discovery-experience",
  });

const facts: { label: Text; value: Text }[] = [
  { label: "Dates", value: "19 au 22 mars 2027" },
  { label: "Lieu", value: "Es-Smara, Maroc" },
  { label: "Format", value: "Voyage de presse et de découverte" },
  { label: "Notre rôle", value: "Organisateur délégué" },
];

const themes: { title: Text; text: Text }[] = [
  {
    title: "Astronomie",
    text: "Observation du ciel nocturne, astrophotographie et chasse aux météorites.",
  },
  {
    title: "Archéologie",
    text: "Exploration des gravures rupestres, un patrimoine millénaire.",
  },
  {
    title: "Rallyes et expéditions",
    text: "Découverte de nouveaux itinéraires propices au tourisme d’aventure.",
  },
  {
    title: "Bivouacs et expériences",
    text: "Immersion dans le désert et découverte d’un grand projet de bivouac. Nuits à l’hôtel.",
  },
  {
    title: "Nature et biodiversité",
    text: "Paysages, faune et richesses géologiques de la province.",
  },
  {
    title: "Culture et traditions",
    text: "Identité sahraouie, hospitalité et savoir-faire ancestraux.",
  },
];

const container: CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 24px",
  boxSizing: "border-box",
};

const heading: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-fraunces), serif",
  fontWeight: 500,
  fontSize: "clamp(30px, 4vw, 46px)",
  lineHeight: 1.1,
  letterSpacing: "-0.02em",
  textWrap: "balance",
};

const button: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "52px",
  padding: "0 26px",
  borderRadius: "8px",
  fontWeight: 600,
  fontSize: "17px",
  lineHeight: 1.25,
  textAlign: "center",
  textDecoration: "none",
  boxSizing: "border-box",
  color: "#0B2545",
};

async function Actions() {
  const t = await getT();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
      <Link href="/contact" style={{ ...button, background: "#C98B3C" }}>
        {t("Nous contacter")}
      </Link>
      <a
        href={site.contact.whatsappUrl}
        target="_blank"
        rel="noopener"
        style={{ ...button, background: "#fff" }}
      >
        {t("Écrire sur WhatsApp")}
      </a>
      <a
        href="/documents/smara-discovery-experience-2027.pdf"
        target="_blank"
        rel="noopener"
        style={{
          ...button,
          background: "transparent",
          color: "#fff",
          border: "2px solid #fff",
        }}
      >
        {t("Voir la plaquette (PDF, 4 Mo)")}
      </a>
    </div>
  );
}

export default async function SmaraDiscoveryPage() {
  const t = await getT();
  return (
    <>
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#0B1426",
          color: "#fff",
        }}
      >
        <Image
          src="/images/smara-discovery-nuit.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          style={{ objectFit: "cover", objectPosition: "75% 60%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(11, 20, 38, 0.6)",
          }}
        />
        <div
          style={{
            ...container,
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            paddingTop: "clamp(64px, 9vw, 130px)",
            paddingBottom: "clamp(130px, 18vw, 250px)",
          }}
        >
          <p style={{ margin: 0, fontWeight: 600, fontSize: "19px" }}>
            {t("Première édition, du 19 au 22 mars 2027")}
          </p>
          <h1
            style={{
              ...heading,
              fontSize: "clamp(38px, 5.4vw, 68px)",
              lineHeight: 1.05,
              maxWidth: "760px",
            }}
          >
            Smara Discovery Experience
          </h1>
          <p
            style={{
              margin: 0,
              maxWidth: "620px",
              fontSize: "21px",
              lineHeight: 1.5,
            }}
          >
            {t(
              "Es-Smara, une terre de découvertes entre ciel, histoire et aventure.",
            )}
          </p>
          <Actions />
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
        style={{ background: "#fff", padding: "clamp(48px, 7vw, 90px) 0" }}
      >
        <div
          style={{
            ...container,
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: "1 1 460px",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              fontSize: "19px",
              lineHeight: 1.6,
            }}
          >
            <h2 style={heading}>{t("Quatre jours pour découvrir Es-Smara")}</h2>
            <p style={{ margin: 0 }}>
              {t(
                "Smara Discovery Experience fait découvrir la province d’Es-Smara à des journalistes, astronomes, archéologues, tour-opérateurs, créateurs de contenus et organisateurs de raids venus de plusieurs continents.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "Sur le terrain, ils explorent ses paysages, son patrimoine et son ciel préservé, et rencontrent les acteurs du territoire. Une invitation à imaginer de nouveaux circuits et à faire connaître la destination.",
              )}
            </p>
            <dl style={{ margin: 0 }}>
              {facts.map((fact) => (
                <div
                  key={t(fact.label)}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "4px 24px",
                    padding: "14px 0",
                    borderTop: "1px solid #EBDDC3",
                  }}
                >
                  <dt style={{ flex: "0 0 110px", color: "#4A5A6A" }}>
                    {t(fact.label)}
                  </dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>
                    {t(fact.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div style={{ flex: "1 1 340px", minWidth: 0 }}>
            <Image
              src="/images/affiche-smara-discovery-2027.jpg"
              alt={t(
                "Affiche de Smara Discovery Experience, du 19 au 22 mars 2027 à Es-Smara",
              )}
              width={1200}
              height={1500}
              sizes="(max-width: 860px) 100vw, 500px"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                borderRadius: "12px",
              }}
            />
          </div>
        </div>
      </section>

      <section
        style={{ background: "#FAF6EF", padding: "clamp(56px, 8vw, 100px) 0" }}
      >
        <div
          style={{
            ...container,
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <h2 style={heading}>{t("Six univers à explorer")}</h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "24px",
            }}
          >
            {themes.map((theme) => (
              <li
                key={t(theme.title)}
                style={{
                  background: "#fff",
                  borderRadius: "12px",
                  padding: "28px",
                }}
              >
                <h3 style={{ ...heading, fontSize: "25px" }}>
                  {t(theme.title)}
                </h3>
                <p
                  style={{
                    margin: "12px 0 0",
                    lineHeight: 1.6,
                    color: "#4A5A6A",
                  }}
                >
                  {t(theme.text)}
                </p>
              </li>
            ))}
          </ul>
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
            ...container,
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <h2 style={heading}>{t("Rejoignez l’aventure")}</h2>
          <p
            style={{
              margin: 0,
              maxWidth: "640px",
              fontSize: "19px",
              lineHeight: 1.6,
            }}
          >
            {t(
              "Vous êtes journaliste, professionnel du voyage ou futur partenaire\u00A0? Écrivez-nous pour en savoir plus.",
            )}
          </p>
          <Actions />
        </div>
      </section>
    </>
  );
}
