import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { Waves } from "@/components/ui/Waves";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Réalisations",
    description:
      "Raid Tanja Lagouira, 18e Congrès mondial des plus belles baies du monde, Smara Invest Expérience : les événements organisés par notre équipe depuis 2008.",
    path: "/projets",
  });

export default async function ProjetsPage() {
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
              {t("Nos réalisations")}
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
                "Les réalisations de notre équipe depuis 2008 : des rendez-vous qui font rayonner le Sud du Maroc, dans le Royaume comme à l’étranger.",
              )}
            </p>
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
            {t("Trois événements récents")}
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(56px, 8vw, 100px)",
            }}
          >
            <article
              style={{
                display: "flex",
                flexWrap: "wrap",
                flexDirection: "row",
                gap: "32px 56px",
                alignItems: "center",
              }}
            >
              <div style={{ flex: "1 1 420px", minWidth: 0 }}>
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
                  }}
                  sizes="(max-width: 760px) 100vw, 720px"
                />
              </div>
              <div
                style={{
                  flex: "1 1 380px",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "clamp(26px, 3vw, 36px)",
                    lineHeight: 1.15,
                    textWrap: "balance",
                  }}
                >
                  {t("18e Congrès mondial des plus belles baies du monde")}
                </h3>
                <dl style={{ margin: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Année")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      2024
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Client")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t(
                        "Comité international des plus belles baies du monde et Conseil de la région Dakhla-Oued Eddahab",
                      )}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Participants")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t("260, de 42 pays")}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Lieu")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t("Dakhla, 4 jours")}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Mission")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t(
                        "Organisation complète : aménagement du palais des congrès, hébergement, accueil des invités, restauration et transport",
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
            <article
              style={{
                display: "flex",
                flexWrap: "wrap",
                flexDirection: "row-reverse",
                gap: "32px 56px",
                alignItems: "center",
              }}
            >
              <div style={{ flex: "1 1 420px", minWidth: 0 }}>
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
                  }}
                  sizes="(max-width: 760px) 100vw, 720px"
                />
              </div>
              <div
                style={{
                  flex: "1 1 380px",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "clamp(26px, 3vw, 36px)",
                    lineHeight: 1.15,
                    textWrap: "balance",
                  }}
                >
                  Smara Invest Expérience
                </h3>
                <dl style={{ margin: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Année")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      2026
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Partenaire")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t("Province d’Es-Smara")}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Participants")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      120
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Lieu")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t("Es-Smara, 4 jours")}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Mission")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t(
                        "Organisation complète, de la conception à l’accueil des participants",
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
            <article
              style={{
                display: "flex",
                flexWrap: "wrap",
                flexDirection: "row",
                gap: "32px 56px",
                alignItems: "center",
              }}
            >
              <div style={{ flex: "1 1 420px", minWidth: 0 }}>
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
                  }}
                  sizes="(max-width: 760px) 100vw, 720px"
                />
              </div>
              <div
                style={{
                  flex: "1 1 380px",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "clamp(26px, 3vw, 36px)",
                    lineHeight: 1.15,
                    textWrap: "balance",
                  }}
                >
                  {t("3e Compétition internationale de pêche touristique")}
                </h3>
                <dl style={{ margin: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Année")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      2026
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Client")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t(
                        "Conseil provincial du tourisme de Dakhla-Oued Eddahab",
                      )}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Participants")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      260
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Lieu")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t("Dakhla, 4 jours")}
                    </dd>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: "1px solid #EBDDC3",
                    }}
                  >
                    <dt style={{ flex: "0 0 120px", color: "#4A5A6A" }}>
                      {t("Mission")}
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      {t(
                        "Organisation technique, aménagement et montage du site, supports imprimés",
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        aria-label={t("Le Raid Tanja Lagouira en image")}
        style={{ position: "relative", height: "clamp(380px, 50vw, 760px)" }}
      >
        <Image
          width={2000}
          height={1500}
          src="/images/raid-convoi.jpg"
          alt={t("Convoi du Raid Tanja Lagouira sur une route du Sud")}
          style={{
            position: "absolute",
            left: 0,
            top: "2px",
            width: "100%",
            height: "calc(100% - 4px)",
            objectFit: "cover",
            objectPosition: "50% 52%",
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
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "40px 64px",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                flex: "1 1 380px",
                minWidth: 0,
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
                {t("Raid Tanja Lagouira, seize éditions depuis 2008")}
              </h2>
              <p style={{ margin: 0, fontSize: "19px", lineHeight: 1.6 }}>
                {t(
                  "Une traversée du Maroc en 4x4, du Nord jusqu’à Dakhla. Ce n’est pas une course : les équipages découvrent les provinces du Sud, rencontrent les investisseurs et soutiennent les associations locales.",
                )}
              </p>
            </div>
            <div style={{ flex: "1 1 460px", minWidth: 0 }}>
              <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <li
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "13px 0",
                    borderTop: "1px solid #EBDDC3",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ flex: "0 0 56px", color: "#13466B" }}>
                    2008
                  </strong>
                  <span>
                    {t(
                      "1re édition, de Tanger à Dakhla, avec une cinquantaine de participants",
                    )}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "13px 0",
                    borderTop: "1px solid #EBDDC3",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ flex: "0 0 56px", color: "#13466B" }}>
                    2012
                  </strong>
                  <span>
                    {t("5e édition, 60 participants et 21 véhicules")}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "13px 0",
                    borderTop: "1px solid #EBDDC3",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ flex: "0 0 56px", color: "#13466B" }}>
                    2016
                  </strong>
                  <span>
                    {t("10e édition, 2 300 km au départ de Bab Sebta")}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "13px 0",
                    borderTop: "1px solid #EBDDC3",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ flex: "0 0 56px", color: "#13466B" }}>
                    2022
                  </strong>
                  <span>{t("14e édition, au départ de Madrid")}</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "13px 0",
                    borderTop: "1px solid #EBDDC3",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ flex: "0 0 56px", color: "#13466B" }}>
                    2023
                  </strong>
                  <span>
                    {t(
                      "15e édition, environ 70 participants et une trentaine de 4x4",
                    )}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "13px 0",
                    borderTop: "1px solid #EBDDC3",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ flex: "0 0 56px", color: "#13466B" }}>
                    2025
                  </strong>
                  <span>
                    {t(
                      "16e édition, pour le 50e anniversaire de la Marche Verte",
                    )}
                  </span>
                </li>
              </ol>
            </div>
          </div>
          <figure
            style={{
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                gap: "20px",
              }}
            >
              <Image
                width={1400}
                height={1050}
                src="/images/raid-preparatifs.jpg"
                alt={t(
                  "Équipes du raid préparant leurs véhicules avant le départ",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectPosition: "50% 50%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <Image
                width={1400}
                height={1050}
                src="/images/raid-equipage.jpg"
                alt={t("Deux participantes à bord de leur voiture")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectPosition: "50% 50%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <Image
                width={1400}
                height={1050}
                src="/images/raid-arrivee.jpg"
                alt={t(
                  "Participante debout dans une voiture, deux drapeaux à la main, sur une avenue pavoisée",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectPosition: "50% 50%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
            </div>
            <figcaption style={{ fontSize: "15px", color: "#4A5A6A" }}>
              {t("Raid Tanja Lagouira, 16e édition, novembre 2025")}
            </figcaption>
          </figure>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              background: "#FAF6EF",
              borderRadius: "12px",
              padding: "clamp(24px, 3vw, 36px)",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                fontSize: "25px",
              }}
            >
              {t("Un raid solidaire")}
            </h3>
            <div
              style={{ display: "flex", flexWrap: "wrap", gap: "28px 40px" }}
            >
              <div style={{ flex: "1 1 200px" }}>
                <strong
                  style={{
                    display: "block",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "34px",
                    lineHeight: 1.1,
                    marginBottom: "6px",
                  }}
                >
                  {t("Plus de 10 tonnes")}
                </strong>
                <span style={{ lineHeight: 1.5, color: "#4A5A6A" }}>
                  {t("de vêtements distribués")}
                </span>
              </div>
              <div style={{ flex: "1 1 200px" }}>
                <strong
                  style={{
                    display: "block",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "34px",
                    lineHeight: 1.1,
                    marginBottom: "6px",
                  }}
                >
                  {t("Plus de 58")}
                </strong>
                <span style={{ lineHeight: 1.5, color: "#4A5A6A" }}>
                  {t(
                    "petites activités créées pour des personnes à mobilité réduite",
                  )}
                </span>
              </div>
              <div style={{ flex: "1 1 200px" }}>
                <strong
                  style={{
                    display: "block",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "34px",
                    lineHeight: 1.1,
                    marginBottom: "6px",
                  }}
                >
                  {t("Plus de 14")}
                </strong>
                <span style={{ lineHeight: 1.5, color: "#4A5A6A" }}>
                  {t("écoles équipées en matériel informatique")}
                </span>
              </div>
            </div>
          </div>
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
            {t("D’autres rendez-vous au service du Sud")}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 56px" }}>
            <div
              style={{
                flex: "1 1 240px",
                minWidth: 0,
                paddingTop: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "27px",
                  lineHeight: 1.2,
                }}
              >
                {t("Sport")}
              </h3>
              <figure
                style={{
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <Image
                  width={1200}
                  height={1136}
                  src="/images/padel-2019.jpg"
                  alt={t(
                    "Joueur de padel en plein échange, sur un court installé en ville",
                  )}
                  style={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    borderRadius: "12px",
                  }}
                  sizes="(max-width: 760px) 100vw, 720px"
                />
                <figcaption
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.45,
                    color: "#4A5A6A",
                  }}
                >
                  {t(
                    "Coupe intercontinentale de padel. Photo : Franck Binisti, Padel Magazine",
                  )}
                </figcaption>
              </figure>
            </div>
            <ul
              style={{
                flex: "3 1 520px",
                minWidth: 0,
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 32px",
                  padding: "24px 0",
                  borderTop: "1px solid #D9C8A6",
                }}
              >
                <strong
                  style={{
                    flex: "0 0 72px",
                    color: "#13466B",
                    fontSize: "19px",
                    lineHeight: 1.45,
                  }}
                >
                  2024
                </strong>
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 500,
                      fontSize: "23px",
                      lineHeight: 1.25,
                    }}
                  >
                    {t("2e Coupe intercontinentale de padel")}
                  </h4>
                  <p style={{ margin: 0, lineHeight: 1.55 }}>
                    {t(
                      "Quatre jours de compétition à Dakhla, avec des équipes venues d’Europe et d’Amérique latine.",
                    )}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.5,
                      color: "#4A5A6A",
                    }}
                  >
                    {t(
                      "Avec la région Dakhla-Oued Eddahab et l’Association européenne des clubs de padel",
                    )}
                  </p>
                </div>
              </li>
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 32px",
                  padding: "24px 0",
                  borderTop: "1px solid #D9C8A6",
                }}
              >
                <strong
                  style={{
                    flex: "0 0 72px",
                    color: "#13466B",
                    fontSize: "19px",
                    lineHeight: 1.45,
                  }}
                >
                  2019
                </strong>
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 500,
                      fontSize: "23px",
                      lineHeight: 1.25,
                    }}
                  >
                    {t("1re Coupe intercontinentale de padel")}
                  </h4>
                  <p style={{ margin: 0, lineHeight: 1.55 }}>
                    {t(
                      "Du 15 au 18 novembre, 24 équipes et une cinquantaine de joueurs des cinq continents réunis à Dakhla.",
                    )}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.5,
                      color: "#4A5A6A",
                    }}
                  >
                    {t(
                      "Avec la région Dakhla-Oued Eddahab, l’Association européenne des clubs de padel et le Cercle Averroès",
                    )}
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <figure
            style={{
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                gap: "20px",
              }}
            >
              <Image
                width={1400}
                height={890}
                src="/images/padel-podium.jpg"
                alt={t("Remise des trophées aux joueuses, sur le podium")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "8 / 5",
                  objectPosition: "50% 100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <Image
                width={1400}
                height={868}
                src="/images/padel-smash.jpg"
                alt={t("Joueur en plein saut pour un smash, devant le public")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "8 / 5",
                  objectPosition: "50% 100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <Image
                width={1400}
                height={893}
                src="/images/padel-filet.jpg"
                alt={t("Deux joueuses au filet pendant un match")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "8 / 5",
                  objectPosition: "50% 100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
            </div>
            <figcaption style={{ fontSize: "15px", color: "#4A5A6A" }}>
              {t(
                "Coupe intercontinentale de padel, Dakhla, novembre 2019. Photos : Franck Binisti, Padel Magazine",
              )}
            </figcaption>
          </figure>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 56px" }}>
            <div
              style={{
                flex: "1 1 240px",
                minWidth: 0,
                paddingTop: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "27px",
                  lineHeight: 1.2,
                }}
              >
                {t("Investissement")}
              </h3>
            </div>
            <ul
              style={{
                flex: "3 1 520px",
                minWidth: 0,
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 32px",
                  padding: "24px 0",
                  borderTop: "1px solid #D9C8A6",
                }}
              >
                <strong
                  style={{
                    flex: "0 0 72px",
                    color: "#13466B",
                    fontSize: "19px",
                    lineHeight: 1.45,
                  }}
                >
                  2021
                </strong>
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 500,
                      fontSize: "23px",
                      lineHeight: 1.25,
                    }}
                  >
                    {t("Week-ends de prospection à Dakhla")}
                  </h4>
                  <p style={{ margin: 0, lineHeight: 1.55 }}>
                    {t(
                      "Plus de 30 investisseurs marocains et étrangers accueillis pendant trois jours pour la première édition.",
                    )}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.5,
                      color: "#4A5A6A",
                    }}
                  >
                    {t(
                      "Avec le Centre régional d’investissement et l’Agence du Sud",
                    )}
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 56px" }}>
            <div
              style={{
                flex: "1 1 240px",
                minWidth: 0,
                paddingTop: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-fraunces), serif",
                  fontWeight: 500,
                  fontSize: "27px",
                  lineHeight: 1.2,
                }}
              >
                {t("Promotion du territoire")}
              </h3>
            </div>
            <ul
              style={{
                flex: "3 1 520px",
                minWidth: 0,
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 32px",
                  padding: "24px 0",
                  borderTop: "1px solid #D9C8A6",
                }}
              >
                <strong
                  style={{
                    flex: "0 0 72px",
                    color: "#13466B",
                    fontSize: "19px",
                    lineHeight: 1.45,
                  }}
                >
                  2019
                </strong>
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 500,
                      fontSize: "23px",
                      lineHeight: 1.25,
                    }}
                  >
                    {t("Pavillon du Maroc à Fuengirola, en Espagne")}
                  </h4>
                  <p style={{ margin: 0, lineHeight: 1.55 }}>
                    {t(
                      "300 m² consacrés à la culture, à la gastronomie et à l’artisanat, lors de la 25e Foire internationale des peuples.",
                    )}
                  </p>
                </div>
              </li>
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 32px",
                  padding: "24px 0",
                  borderTop: "1px solid #D9C8A6",
                }}
              >
                <strong
                  style={{
                    flex: "0 0 72px",
                    color: "#13466B",
                    fontSize: "19px",
                    lineHeight: 1.45,
                  }}
                >
                  2018
                </strong>
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 500,
                      fontSize: "23px",
                      lineHeight: 1.25,
                    }}
                  >
                    {t("Semaine de Dakhla à Torremolinos, en Espagne")}
                  </h4>
                  <p style={{ margin: 0, lineHeight: 1.55 }}>
                    {t(
                      "Du 21 au 28 juillet, une semaine de tourisme, de culture, de gastronomie et de folklore pour présenter la région au public espagnol.",
                    )}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.5,
                      color: "#4A5A6A",
                    }}
                  >
                    {t(
                      "Avec la mairie de Torremolinos et le Conseil régional du tourisme de Dakhla",
                    )}
                  </p>
                </div>
              </li>
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 32px",
                  padding: "24px 0",
                  borderTop: "1px solid #D9C8A6",
                }}
              >
                <strong
                  style={{
                    flex: "0 0 72px",
                    color: "#13466B",
                    fontSize: "19px",
                    lineHeight: 1.45,
                  }}
                >
                  2018
                </strong>
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 500,
                      fontSize: "23px",
                      lineHeight: 1.25,
                    }}
                  >
                    {t("Voyage de presse à Dakhla")}
                  </h4>
                  <p style={{ margin: 0, lineHeight: 1.55 }}>
                    {t(
                      "Des journalistes marocains et étrangers invités à découvrir « Dakhla et ses sept merveilles de la nature ».",
                    )}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.5,
                      color: "#4A5A6A",
                    }}
                  >
                    {t("Avec le Conseil régional de Dakhla-Oued Eddahab")}
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <figure
            style={{
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                gap: "20px",
              }}
            >
              <Image
                width={1400}
                height={1050}
                src="/images/torremolinos-musique.jpg"
                alt={t(
                  "Musiciennes sahraouies jouant du tambour sous une tente, sur un tapis rouge",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectPosition: "50% 50%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <Image
                width={1400}
                height={1050}
                src="/images/torremolinos-tentes.jpg"
                alt={t(
                  "Tentes traditionnelles et lanternes installées en bord de rue à Torremolinos",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectPosition: "50% 50%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <Image
                width={640}
                height={427}
                src="/images/torremolinos-delegation.jpg"
                alt={t(
                  "Délégation réunie devant le palais des congrès de Torremolinos",
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectPosition: "50% 50%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
                sizes="(max-width: 760px) 100vw, 720px"
              />
            </div>
            <figcaption style={{ fontSize: "15px", color: "#4A5A6A" }}>
              {t("Semaine de Dakhla à Torremolinos, 2018")}
            </figcaption>
          </figure>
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
            {t("Votre projet sera-t-il le prochain ?")}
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
