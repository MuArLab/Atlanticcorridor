import Image from "next/image";
import Link from "next/link";
import { Waves } from "@/components/ui/Waves";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projets",
  description:
    "18e Congrès mondial des plus belles baies du monde, Smara Invest Expérience et compétition internationale de pêche touristique.",
  path: "/projets",
});

export default function ProjetsPage() {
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
              Découvrez nos projets
            </h1>
            <p
              style={{
                margin: 0,
                maxWidth: "620px",
                fontSize: "19px",
                lineHeight: 1.55,
              }}
            >
              Des événements d’envergure organisés à Dakhla et à Es-Smara, pour
              des institutions, des associations et des réseaux internationaux.
            </p>
          </div>
          <div style={{ flex: "1 1 400px", minWidth: 0 }}>
            <Image
              width={1400}
              height={933}
              src="/images/expertise-evenementiel.jpg"
              alt="Scène du 18e congrès mondial des plus belles baies du monde"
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
                  alt="Participants devant le palais des congrès de Dakhla"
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
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "clamp(26px, 3vw, 36px)",
                    lineHeight: 1.15,
                    textWrap: "balance",
                  }}
                >
                  18e Congrès mondial des plus belles baies du monde
                </h2>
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
                      Client
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Comité international des plus belles baies du monde et
                      Conseil de la région Dakhla-Oued Eddahab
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
                      Participants
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      260, de 42 pays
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
                      Durée
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      4 jours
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
                      Lieu
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Dakhla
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
                      Mission
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Organisation complète, de la conception à l’accueil des
                      participants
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
                  alt="Table ronde sur la scène de Smara Invest Expérience"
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
                <h2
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
                </h2>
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
                      Client
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Province d’Es-Smara et association Nord Sud Action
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
                      Participants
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
                      Durée
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      4 jours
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
                      Lieu
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Es-Smara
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
                      Mission
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Organisation complète, de la conception à l’accueil des
                      participants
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
                  alt="Arche et tentes de la compétition de pêche sur la plage"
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
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 500,
                    fontSize: "clamp(26px, 3vw, 36px)",
                    lineHeight: 1.15,
                    textWrap: "balance",
                  }}
                >
                  3e Compétition internationale de pêche touristique
                </h2>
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
                      Client
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Conseil provincial du tourisme de Dakhla-Oued Eddahab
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
                      Participants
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
                      Durée
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      4 jours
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
                      Lieu
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Dakhla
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
                      Mission
                    </dt>
                    <dd
                      style={{ margin: 0, fontWeight: 600, lineHeight: 1.45 }}
                    >
                      Organisation complète, de la conception à l’accueil des
                      participants
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
        </div>
      </section>
      <div style={{ background: "#fff", marginBottom: "-1px" }}>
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
            Votre projet sera-t-il le prochain&nbsp;?
          </h2>
          <p
            style={{
              margin: 0,
              maxWidth: "640px",
              fontSize: "19px",
              lineHeight: 1.6,
            }}
          >
            Présentez-nous votre besoin. Nous vous recontacterons pour préciser
            votre projet et vous proposer un accompagnement adapté.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/contact"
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
              Demander un devis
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
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
