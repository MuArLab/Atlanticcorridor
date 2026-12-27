import { Waves } from "@/components/ui/Waves";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Mentions légales",
    description: "Mentions légales du site ATLANTIC CORRIDOR.",
    path: "/mentions-legales",
  });

export default async function MentionsLegalesPage() {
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
              {t("Mentions légales")}
            </h1>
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
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                textWrap: "balance",
                fontSize: "30px",
              }}
            >
              {t("Éditeur du site")}
            </h2>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              {t(
                "ATLANTIC CORRIDOR, S.A.R.L. AU au capital social de 100 000 dirhams.",
              )}
            </p>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              {t("Siège : 1 Kassam 2, Dakhla, Maroc.")}
            </p>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              RC (OD) : 32 407. IF : 73351780. TP : 77524401. ICE :
              004017719000082.
            </p>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              {t(
                "Téléphone et WhatsApp\u00A0: +212 661 24 58 44. Email\u00A0: contact@atlanticcorridor.ma",
              )}
            </p>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                textWrap: "balance",
                fontSize: "30px",
              }}
            >
              {t("Hébergement")}
            </h2>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              {t("Vercel Inc., États-Unis, vercel.com")}
            </p>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                textWrap: "balance",
                fontSize: "30px",
              }}
            >
              {t("Propriété intellectuelle")}
            </h2>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              {t(
                "L’ensemble des contenus de ce site (textes, éléments graphiques, structure) est protégé. Toute reproduction non autorisée est interdite.",
              )}
            </p>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                textWrap: "balance",
                fontSize: "30px",
              }}
            >
              {t("Données personnelles")}
            </h2>
            <p style={{ margin: 0, maxWidth: "760px", lineHeight: 1.65 }}>
              {t(
                "Les informations transmises par le formulaire de contact sont utilisées uniquement pour répondre à votre demande.",
              )}
            </p>
          </div>
        </div>
      </section>
      <div style={{ marginBottom: "-1px" }}>
        <Waves
          layers={[
            ["#EBDDC3", 1],
            ["#1B8A9A", 0.8],
            ["#13466B", 1],
            ["#081B34", 1],
          ]}
        />
      </div>
    </>
  );
}
