import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { Waves } from "@/components/ui/Waves";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: "À propos",
    description:
      "Basée à Dakhla, ATLANTIC CORRIDOR crée des passerelles entre les territoires, les entreprises et les publics.",
    path: "/a-propos",
  });

export default async function AboutPage() {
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
              {t("Un partenaire pour avancer")}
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
                "Communication, tourisme, événementiel, voyage et conseil, depuis Dakhla vers tout le Maroc, les Canaries et l’Afrique.",
              )}
            </p>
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
          padding: "clamp(40px, 6vw, 72px) 0 0",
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
            gap: "32px 56px",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              flex: "0 0 220px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <Image
              width={800}
              height={800}
              src="/images/omar-el-alaoui-portrait.jpg"
              alt={t("Portrait d’Omar EL ALAOUI EL BALRHITI")}
              style={{
                display: "block",
                width: "220px",
                height: "220px",
                borderRadius: "12px",
              }}
              sizes="220px"
            />
            <div style={{ lineHeight: 1.4 }}>
              <strong style={{ display: "block", fontSize: "19px" }}>
                Omar EL ALAOUI EL&nbsp;BALRHITI
              </strong>
              <p style={{ margin: "4px 0 0" }}>{t("Directeur général")}</p>
              <p style={{ margin: 0 }}>ATLANTIC CORRIDOR</p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                {t("Président fondateur de l’association Nord Sud Action")}
              </p>
              <p style={{ margin: "8px 0 0", fontSize: "16px" }}>
                {t(
                  "Ex-vice-président du Conseil régional du tourisme de Dakhla-Oued Eddahab",
                )}
              </p>
            </div>
          </div>
          <div
            style={{
              flex: "1 1 460px",
              minWidth: 0,
              maxWidth: "740px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              fontSize: "19px",
              lineHeight: 1.65,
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
              }}
            >
              ATLANTIC CORRIDOR
            </h2>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "24px",
                lineHeight: 1.35,
                color: "#13466B",
              }}
            >
              {t("Des idées, des territoires, des horizons.")}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "Basée à Dakhla, avec une succursale à Es-Smara et des ateliers à Casablanca et Meknès, ATLANTIC CORRIDOR est une agence pluridisciplinaire spécialisée dans la communication, l’événementiel, le tourisme, le voyage et le conseil.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "Notre ambition est de créer des passerelles entre les territoires, les entreprises et les publics, en donnant vie à des projets porteurs de sens et de valeur.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "Nous accompagnons les entreprises, les institutions, les associations et les porteurs de projets à travers une approche qui conjugue créativité, vision stratégique, proximité et maîtrise opérationnelle.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "Fortes d’une expérience acquise depuis 2008, nos équipes ont contribué à la réalisation d’événements d’envergure nationale et internationale, parmi lesquels les seize éditions du Raid Tanja Lagouira, le Forum des investisseurs internationaux, le Forum des gens de la mer, le 18ᵉ Congrès mondial des plus belles baies du monde, réunissant à Dakhla 260 participants issus de 42 pays, ainsi que la réalisation, durant 18 ans, du pavillon de la Région Dakhla-Oued Eddahab au SIAM de Meknès.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "À ces références s’ajoutent de nombreuses actions et manifestations économiques, sportives et touristiques organisées au Maroc, au Sénégal, aux îles Canaries, en Espagne, en France et au Panama.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "De la réflexion stratégique à la réalisation sur le terrain, nous mobilisons un savoir-faire transversal\u00A0: conception, scénographie, aménagement des espaces, production de supports de communication, accueil, hébergement, restauration et logistique.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              {t(
                "Notre ancrage territorial, notre connaissance du Sud marocain et notre ouverture à l’international nous permettent d’imaginer des solutions adaptées à chaque projet, avec une attention particulière portée à la qualité et au détail.",
              )}
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "22px",
                lineHeight: 1.35,
                color: "#13466B",
              }}
            >
              {t(
                "Chaque projet est une rencontre. Chaque réalisation, une nouvelle passerelle.",
              )}
            </p>
            <p style={{ margin: 0 }}>
              <Link
                href="/projets"
                style={{ fontWeight: 600, textDecoration: "underline" }}
              >
                {t("Découvrir quelques-unes de nos réalisations →")}
              </Link>
            </p>
          </div>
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
          <div
            style={{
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
                  "Notre siège est à Dakhla. Nous intervenons partout au Maroc comme à l’étranger, et surtout entre Es-Smara, Laâyoune, Dakhla, Las Palmas et l’Afrique.",
                )}
              </p>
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
            ["#FAF6EF", 1],
          ]}
          position="bottom"
        />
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
          <div style={{ display: "flex", flexWrap: "wrap", gap: "56px" }}>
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
                {t("Notre vision")}
              </h2>
              <p style={{ margin: 0, fontSize: "20px", lineHeight: 1.6 }}>
                {t(
                  "Contribuer au rayonnement des territoires et au développement des organisations, avec une communication cohérente, des événements fédérateurs et des expériences porteuses de sens.",
                )}
              </p>
            </div>
            <div
              style={{
                flex: "1 1 420px",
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
                {t("Nos engagements")}
              </h2>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <li
                  style={{
                    padding: "20px 0",
                    borderTop: "1px solid #D8BC8B",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "23px",
                    lineHeight: 1.3,
                  }}
                >
                  {t("Une proposition adaptée aux besoins de chaque client")}
                </li>
                <li
                  style={{
                    padding: "20px 0",
                    borderTop: "1px solid #D8BC8B",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "23px",
                    lineHeight: 1.3,
                  }}
                >
                  {t("Des prestations et un budget clairement définis")}
                </li>
                <li
                  style={{
                    padding: "20px 0",
                    borderTop: "1px solid #D8BC8B",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "23px",
                    lineHeight: 1.3,
                  }}
                >
                  {t("Une coordination attentive des intervenants")}
                </li>
                <li
                  style={{
                    padding: "20px 0",
                    borderTop: "1px solid #D8BC8B",
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "23px",
                    lineHeight: 1.3,
                  }}
                >
                  {t("Un suivi à chaque étape du projet")}
                </li>
              </ul>
            </div>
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
            {t("Vous avez un projet\u00A0? Parlons-en.")}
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
