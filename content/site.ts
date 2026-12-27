import { services } from "@/content/services";

export const site = {
  name: "ATLANTIC CORRIDOR",
  shortName: "Atlantic Corridor",
  url: "https://atlanticcorridor.ma",
  locale: "fr_MA",
  lang: "fr",
  tagline: "Communication · Tourisme · Événementiel · Voyage · Conseil",
  location: {
    city: "Dakhla",
    country: "Maroc",
    label: "Dakhla, Maroc",
    streetAddress: "1 Kassam 2",
  },
  contact: {
    email: "contact@atlanticcorridor.ma",
    phoneDisplay: "+212 661 24 58 44",
    phoneTel: "+212661245844",
    whatsappUrl: "https://wa.me/212661245844",
  },
  /** Adresses par direction, dans l'ordre d'affichage du pied de page. */
  departments: [
    { label: "Direction générale", email: "alaoui@atlanticcorridor.ma" },
    {
      label: "Direction Relations publiques",
      email: "oumnia@atlanticcorridor.ma",
    },
    { label: "Direction Marketing", email: "abla@atlanticcorridor.ma" },
    { label: "Direction Technique", email: "ahmed@atlanticcorridor.ma" },
  ],
  // TODO: official social profile URLs when available
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    linkedin: null as string | null,
  },
  seo: {
    defaultTitle: "ATLANTIC CORRIDOR — Communication, tourisme et événementiel à Dakhla",
    titleTemplate: "%s | ATLANTIC CORRIDOR",
    defaultDescription:
      "ATLANTIC CORRIDOR accompagne entreprises et institutions à Dakhla et au Maroc en communication, tourisme, événementiel, voyage et conseil.",
  },
  nav: {
    primary: [
      { href: "/", label: "Accueil" },
      { href: "/a-propos", label: "À propos" },
    ],
    expertisesLabel: "Expertises",
    expertises: services.map((service) => ({
      href: service.href,
      label: service.navLabel,
    })),
    secondary: [
      { href: "/projets", label: "Réalisations" },
      { href: "/contact", label: "Contact" },
    ],
    cta: { href: "/contact?type=devis", label: "Demander un devis" },
  },
  footer: {
    tagline:
      "Un partenaire local à Dakhla pour vos projets de communication, tourisme, événementiel, voyage et conseil.",
    columns: {
      expertises: {
        title: "Expertises",
        links: services.map((service) => ({
          href: service.href,
          label: service.navLabel,
        })),
      },
      entreprise: {
        title: "Entreprise",
        links: [
          { href: "/a-propos", label: "À propos" },
          { href: "/projets", label: "Réalisations" },
          { href: "/contact", label: "Contact" },
          { href: "/mentions-legales", label: "Mentions légales" },
        ],
      },
    },
    legalLink: { href: "/mentions-legales", label: "Mentions légales" },
    copyrightSuffix: "ATLANTIC CORRIDOR. Tous droits réservés.",
  },
  whatsappFloat: {
    ariaLabel: "Nous contacter sur WhatsApp",
  },
  home: {
    h1: "Vos idées prennent forme. Vos projets prennent de l'ampleur.",
    tagline: "Communication · Tourisme · Événementiel · Voyage · Conseil",
    intro: [
      "ATLANTIC CORRIDOR accompagne les entreprises, les institutions et les porteurs de projets dans leur communication, l'organisation de leurs événements et la conception d'expériences touristiques et de voyages sur mesure.",
      "Ancrés à Dakhla et ouverts sur le Maroc et l'international, nous réunissons créativité, connaissance du terrain et coordination opérationnelle pour construire des solutions adaptées à vos objectifs.",
    ],
    primaryCta: { href: "/contact", label: "Demander un devis" },
    secondaryCta: {
      href: "whatsapp",
      label: "Nous contacter sur WhatsApp",
    },
    expertisesTitle: "Cinq expertises au service de vos projets",
    expertises: [
      {
        slug: "communication" as const,
        title: "Communication",
        description:
          "Construire votre image, faire connaître votre activité et donner de la visibilité à vos projets.",
      },
      {
        slug: "tourisme" as const,
        title: "Tourisme",
        description:
          "Valoriser les destinations et concevoir des expériences qui révèlent leur identité.",
      },
      {
        slug: "evenementiel" as const,
        title: "Événementiel",
        description:
          "Imaginer et organiser des événements qui rassemblent, marquent les esprits et créent des rencontres.",
      },
      {
        slug: "voyage" as const,
        title: "Voyage",
        description:
          "Préparer des séjours et déplacements sur mesure, pour les groupes comme pour les professionnels.",
      },
      {
        slug: "conseil" as const,
        title: "Conseil",
        description:
          "Vous aider à structurer votre projet, définir vos priorités et développer vos partenariats.",
      },
    ],
    processTitle: "De la conception à la réalisation",
    processIntro:
      "Chaque projet commence par une écoute attentive de vos besoins. Nous définissons ensuite une proposition adaptée à votre public, à votre budget et à vos délais, puis coordonnons sa mise en œuvre.",
    processSteps: [
      { step: 1, title: "Écoute" },
      { step: 2, title: "Proposition" },
      { step: 3, title: "Mise en œuvre" },
    ],
    closingCta: {
      title: "Vous avez un projet\u00A0? Parlons-en.",
      href: "/contact",
      label: "Demander un devis",
    },
  },
  about: {
    h1: "ATLANTIC CORRIDOR, un partenaire pour avancer",
    paragraphs: [
      "ATLANTIC CORRIDOR est une entreprise basée à Dakhla, active dans la communication, le tourisme, l'événementiel, le voyage et le conseil.",
      "Notre ambition\u00A0: créer des passerelles entre les territoires, les entreprises et les publics, en transformant les idées en projets concrets.",
      "Nous accompagnons les entreprises, les institutions, les associations et les porteurs de projets avec une approche qui associe compréhension des enjeux, créativité et suivi sur le terrain.",
    ],
    visionTitle: "Notre vision",
    vision:
      "Contribuer au rayonnement des territoires et au développement des organisations à travers une communication cohérente, des événements fédérateurs et des expériences porteuses de sens.",
    engagementsTitle: "Nos engagements",
    engagements: [
      "Une proposition adaptée aux besoins de chaque client.",
      "Des prestations et un budget clairement définis.",
      "Une coordination attentive des intervenants.",
      "Un suivi à chaque étape du projet.",
    ],
  },
  projectsPage: {
    h1: "Découvrez nos projets",
    intro:
      "Une sélection de missions, d'événements et d'expériences illustrant notre approche et nos expertises.",
    emptyMessage: "Nos réalisations seront publiées prochainement.",
    emptyHint:
      "Chaque étude de cas présentera les blocs suivants, dès que des réalisations documentées seront disponibles.",
    emptyCta: { href: "/contact", label: "Demander un devis" },
    blocksPreview: [
      "Le contexte et les objectifs",
      "Les prestations réalisées",
      "Une sélection de photos ou de vidéos",
      "Les résultats documentés",
      "Le témoignage du client, lorsqu'il est disponible",
    ],
    filterAll: "Tous",
  },
  ui: {
    learnMore: "En savoir plus",
    prestationsTitle: "Nos prestations",
    selectService: "Sélectionnez un service",
    contactQuickHint:
      "Pour une réponse rapide, contactez-nous aussi sur WhatsApp ou par email à",
  },
  contactPage: {
    h1: "Donnons vie à votre prochain projet",
    intro:
      "Vous préparez un événement, souhaitez développer votre communication ou recherchez une expérience de voyage sur mesure\u00A0? Présentez-nous votre besoin. Nous vous recontacterons pour préciser votre projet et vous proposer un accompagnement adapté.",
    detailsLabel: "ATLANTIC CORRIDOR — Dakhla, Maroc",
    phoneLabel: "Téléphone / WhatsApp",
    primaryCta: { href: "/contact", label: "Demander un devis" },
    whatsappCta: {
      label: "Nous contacter sur WhatsApp",
    },
    form: {
      typeLegend: "Que souhaitez-vous faire\u00A0?",
      types: [
        { value: "message", label: "Envoyer un message" },
        { value: "devis", label: "Demander un devis" },
      ],
      fullName: "Nom complet",
      organisation: "Organisation",
      email: "E-mail",
      emailConfirm: "Confirmez votre e-mail",
      phone: "Téléphone / WhatsApp",
      service: "Service concerné",
      period: "Période ou date souhaitée",
      participants: "Nombre de participants (si applicable)",
      message: "Votre message",
      messageQuote: "Description du projet",
      consent:
        "J'accepte d'être recontacté(e) au sujet de ma demande",
      submit: "Envoyer mon message",
      submitQuote: "Envoyer ma demande de devis",
      submitting: "Envoi en cours…",
      requiredNote: "Les champs marqués d'un astérisque (*) sont obligatoires.",
      successTitle: "Message envoyé",
      successMessage:
        "Merci. Nous avons bien reçu votre message et vous recontacterons rapidement.",
      successAnother: "Envoyer un autre message",
      errorTitle: "Envoi impossible",
      errorMessage:
        "Nous n'avons pas pu envoyer votre message pour le moment. Réessayez, ou contactez-nous directement sur WhatsApp.",
      errorConfigMessage:
        "L'envoi par email n'est pas encore configuré. Merci de nous écrire sur WhatsApp ou à contact@atlanticcorridor.ma.",
      retry: "Réessayer",
    },
  },
  notFound: {
    title: "Page introuvable",
    description:
      "La page que vous recherchez n'existe pas ou a été déplacée.",
    cta: { href: "/", label: "Retour à l'accueil" },
  },
  processShared: {
    title: "De la conception à la réalisation",
    steps: [
      { step: 1, title: "Écoute" },
      { step: 2, title: "Proposition" },
      { step: 3, title: "Mise en œuvre" },
    ],
  },
} as const;

/** @deprecated Prefer importing `site` from content/site — kept for gradual migration. */
export const SITE_URL = site.url;
export const SITE_NAME = site.name;
export const SITE_DESCRIPTION = site.seo.defaultDescription;
