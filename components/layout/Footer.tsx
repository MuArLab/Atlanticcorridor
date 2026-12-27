import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/LocaleLink";
import { site } from "@/content/site";
import { getT } from "@/lib/i18n-server";

export async function Footer() {
  const t = await getT();
  return (
    <footer style={{ background: "#081B34", color: "#CDE8EC" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "36px",
          paddingTop: "56px",
          paddingRight: "24px",
          paddingBottom: "28px",
          paddingLeft: "24px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 48px" }}>
          <div
            style={{
              flex: "1 1 260px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <Image
              width={804}
              height={162}
              src="/images/logos/logo-white.png"
              alt="Atlantic Corridor"
              style={{ display: "block", width: "230px", height: "auto" }}
              sizes="230px"
            />
            <p style={{ margin: 0, maxWidth: "300px", lineHeight: 1.55 }}>
              {t(
                "Votre partenaire en communication, tourisme, événementiel, voyage et conseil, de Dakhla vers tout le Maroc et l’Afrique.",
              )}
            </p>
          </div>
          <div style={{ flex: "1 1 170px" }}>
            <strong
              style={{ display: "block", marginBottom: "8px", color: "#fff" }}
            >
              {t("Expertises")}
            </strong>
            <Link
              href="/communication"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Communication")}
            </Link>
            <Link
              href="/tourisme"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Tourisme")}
            </Link>
            <Link
              href="/evenementiel"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Événementiel")}
            </Link>
            <Link
              href="/voyage"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Voyage")}
            </Link>
            <Link
              href="/conseil"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Conseil")}
            </Link>
          </div>
          <div style={{ flex: "1 1 170px" }}>
            <strong
              style={{ display: "block", marginBottom: "8px", color: "#fff" }}
            >
              {t("Entreprise")}
            </strong>
            <Link
              href="/a-propos"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("À propos")}
            </Link>
            <Link
              href="/projets"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Réalisations")}
            </Link>
            <Link
              href="/contact"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Contact")}
            </Link>
            <Link
              href="/mentions-legales"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {t("Mentions légales")}
            </Link>
          </div>
          <div style={{ flex: "1 1 170px" }}>
            <strong
              style={{ display: "block", marginBottom: "8px", color: "#fff" }}
            >
              {t("Contact")}
            </strong>
            <a
              href="tel:+212661245844"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              +212 661 24 58 44
            </a>
            <a
              href="https://wa.me/212661245844"
              target="_blank"
              rel="noopener"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              WhatsApp
            </a>
            <a
              href="mailto:contact@atlanticcorridor.ma"
              style={{
                color: "#CDE8EC",
                textDecoration: "none",
                minHeight: "40px",
                display: "flex",
                alignItems: "center",
              }}
            >
              contact@atlanticcorridor.ma
            </a>
          </div>
        </div>
        <dl
          style={{
            margin: 0,
            borderTop: "1px solid #2B5478",
            paddingTop: "28px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "12px 24px",
          }}
        >
          {site.departments.map((department) => (
            <div key={department.email}>
              <dt style={{ fontWeight: 600, color: "#fff" }}>
                {t(department.label)}
              </dt>
              <dd style={{ margin: 0 }}>
                <a
                  href={`mailto:${department.email}`}
                  style={{
                    color: "#CDE8EC",
                    textDecoration: "none",
                    minHeight: "40px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {department.email}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <div
          style={{
            borderTop: "1px solid #2B5478",
            paddingTop: "20px",
            fontSize: "15px",
          }}
        >
          © {new Date().getFullYear()} ATLANTIC CORRIDOR.{" "}
          {t("Siège\u00A0: Dakhla, Maroc")}.
        </div>
      </div>
    </footer>
  );
}
