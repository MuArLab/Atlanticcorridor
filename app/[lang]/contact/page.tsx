import { Waves } from "@/components/ui/Waves";
import { ContactForm } from "@/components/forms/ContactForm";
import { createPageMetadata } from "@/lib/seo";
import { getT } from "@/lib/i18n-server";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Contact et devis",
    description:
      "Présentez-nous votre projet : téléphone, WhatsApp, email ou demande de devis.",
    path: "/contact",
  });

type ContactPageProps = {
  searchParams: Promise<{ type?: string; service?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const t = await getT();
  const params = await searchParams;
  // Un service dans l'adresse suppose une demande de devis.
  const type = params.type === "devis" || params.service ? "devis" : "message";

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
              {t("Donnons vie à votre prochain projet")}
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
                "Un événement à préparer, une communication à développer ou un voyage sur mesure\u00A0? Présentez-nous votre besoin\u00A0: nous vous recontacterons pour vous proposer un accompagnement adapté.",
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
              gap: "56px",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                flex: "1 1 320px",
                minWidth: 0,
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
                {t("Nos coordonnées")}
              </h2>
              <dl style={{ margin: 0 }}>
                <div
                  style={{ padding: "16px 0", borderTop: "1px solid #EBDDC3" }}
                >
                  <dt style={{ color: "#4A5A6A", marginBottom: "4px" }}>
                    {t("Téléphone et WhatsApp")}
                  </dt>
                  <dd style={{ margin: 0, fontSize: "20px", fontWeight: 600 }}>
                    <a href="tel:+212661245844">+212 661 24 58 44</a>
                  </dd>
                </div>
                <div
                  style={{ padding: "16px 0", borderTop: "1px solid #EBDDC3" }}
                >
                  <dt style={{ color: "#4A5A6A", marginBottom: "4px" }}>
                    {t("Email")}
                  </dt>
                  <dd style={{ margin: 0, fontSize: "20px", fontWeight: 600 }}>
                    <a href="mailto:contact@atlanticcorridor.ma">
                      contact@atlanticcorridor.ma
                    </a>
                  </dd>
                </div>
                <div
                  style={{ padding: "16px 0", borderTop: "1px solid #EBDDC3" }}
                >
                  <dt style={{ color: "#4A5A6A", marginBottom: "4px" }}>
                    {t("Siège")}
                  </dt>
                  <dd style={{ margin: 0, fontSize: "20px", fontWeight: 600 }}>
                    {t("Dakhla, Maroc")}
                  </dd>
                </div>
                <div
                  style={{ padding: "16px 0", borderTop: "1px solid #EBDDC3" }}
                >
                  <dt style={{ color: "#4A5A6A", marginBottom: "4px" }}>
                    {t("Nous intervenons")}
                  </dt>
                  <dd style={{ margin: 0, fontSize: "20px", fontWeight: 600 }}>
                    {t(
                      "Partout au Maroc, aux Canaries, en Afrique et à l’étranger",
                    )}
                  </dd>
                </div>
              </dl>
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
                  background: "#0B2545",
                  color: "#fff",
                  alignSelf: "flex-start",
                }}
              >
                {t("Écrire sur WhatsApp")}
              </a>
            </div>
            <ContactForm
              key={`${type}-${params.service ?? ""}`}
              defaultType={type}
              defaultService={params.service}
            />
          </div>
        </div>
      </section>
      <div style={{ background: "#fff", marginBottom: "-1px" }}>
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
