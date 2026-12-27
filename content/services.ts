import type { UiText } from "@/content/translations-ui";

export type ServiceSlug =
  "communication" | "tourisme" | "evenementiel" | "voyage" | "conseil";

export type Service = {
  slug: ServiceSlug;
  href: `/${ServiceSlug}`;
  navLabel: UiText;
  title: UiText;
  h1: string;
  intro: string[];
  prestations: string[];
  ctaLabel: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "communication",
    href: "/communication",
    navLabel: "Communication",
    title: "Communication",
    h1: "Une image cohérente. Des messages qui portent.",
    intro: [
      "ATLANTIC CORRIDOR vous accompagne dans la création de votre identité et la mise en valeur de votre activité. Nous concevons des supports et des actions de communication adaptés à vos publics et à vos objectifs.",
    ],
    prestations: [
      "Stratégie de communication et plan d'action.",
      "Création d'identité visuelle et de supports graphiques.",
      "Brochures, dossiers de présentation et plaquettes commerciales.",
      "Contenus pour les réseaux sociaux et campagnes digitales.",
      "Conception de sites vitrines et de contenus web.",
      "Production photographique et audiovisuelle.",
      "Relations presse et communication institutionnelle.",
      "Signalétique, habillage d'espaces et supports promotionnels.",
    ],
    ctaLabel: "Parlons de votre communication",
    seoDescription:
      "Communication à Dakhla et au Maroc\u00A0: identité visuelle, supports, réseaux sociaux, sites vitrines et communication institutionnelle avec ATLANTIC CORRIDOR.",
  },
  {
    slug: "tourisme",
    href: "/tourisme",
    navLabel: "Tourisme",
    title: "Tourisme",
    h1: "Révéler les territoires. Créer des expériences.",
    intro: [
      "Nous accompagnons les acteurs du tourisme dans la valorisation de leurs destinations et la conception d'offres qui associent découverte, culture, nature et rencontres.",
      "Avec une attention particulière portée à Dakhla et aux provinces du Sud, nous contribuons à mettre en lumière les richesses locales et à développer des expériences adaptées aux visiteurs.",
    ],
    prestations: [
      "Promotion touristique et marketing territorial.",
      "Conception de circuits et d'expériences thématiques.",
      "Excursions et découvertes culturelles.",
      "Expériences entre océan et désert.",
      "Voyages de familiarisation pour les professionnels et les médias.",
      "Programmes de tourisme d'affaires et de motivation.",
      "Accompagnement des établissements et des porteurs de projets touristiques.",
    ],
    ctaLabel: "Construisons votre projet touristique",
    seoDescription:
      "Tourisme à Dakhla et dans les provinces du Sud\u00A0: promotion territoriale, circuits, expériences et tourisme d'affaires avec ATLANTIC CORRIDOR.",
  },
  {
    slug: "evenementiel",
    href: "/evenementiel",
    navLabel: "Événementiel",
    title: "Événementiel",
    h1: "Des événements pensés dans les détails.",
    intro: [
      "ATLANTIC CORRIDOR conçoit et coordonne vos événements professionnels, institutionnels, culturels et sportifs.",
      "Du concept initial à l'accueil des participants, nous organisons les différentes composantes de votre événement pour assurer une expérience fluide et soignée.",
    ],
    prestations: [
      "Congrès, conférences, forums et séminaires.",
      "Salons, expositions et stands.",
      "Lancements de produits et inaugurations.",
      "Rencontres professionnelles et rendez-vous B2B.",
      "Événements sportifs et culturels.",
      "Dîners de gala et cérémonies.",
      "Scénographie, décoration et signalétique.",
      "Coordination technique\u00A0: scène, sonorisation, éclairage et écrans.",
      "Accueil, transferts, hébergement et coordination des prestataires.",
    ],
    ctaLabel: "Demander un devis événementiel",
    seoDescription:
      "Événementiel à Dakhla et au Maroc\u00A0: congrès, salons, lancements, scénographie et coordination technique avec ATLANTIC CORRIDOR.",
  },
  {
    slug: "voyage",
    href: "/voyage",
    navLabel: "Voyage",
    title: "Voyage",
    h1: "Des voyages adaptés à votre rythme et à vos envies.",
    intro: [
      "Nous concevons des programmes sur mesure pour les groupes, les entreprises et les voyageurs souhaitant découvrir une destination dans les meilleures conditions.",
      "Séjour de découverte, déplacement professionnel ou voyage de motivation\u00A0: chaque proposition tient compte de vos attentes, de votre budget et du profil des participants.",
    ],
    prestations: [
      "Séjours à Dakhla et dans les provinces du Sud.",
      "Circuits de découverte au Maroc.",
      "Voyages de groupes et programmes thématiques.",
      "Déplacements professionnels et délégations.",
      "Voyages de motivation pour les entreprises.",
      "Coordination de l'hébergement, des transferts et des excursions.",
      "Programmes d'activités et accompagnement sur place.",
    ],
    ctaLabel: "Recevoir une proposition de voyage",
    seoDescription:
      "Voyages sur mesure à Dakhla et au Maroc\u00A0: groupes, délégations, motivation et circuits de découverte avec ATLANTIC CORRIDOR.",
  },
  {
    slug: "conseil",
    href: "/conseil",
    navLabel: "Conseil",
    title: "Conseil",
    h1: "Structurer vos idées. Préparer leur mise en œuvre.",
    intro: [
      "ATLANTIC CORRIDOR accompagne les organisations et les porteurs de projets dans la définition de leur positionnement, la préparation de leurs actions et le développement de leurs partenariats.",
      "Notre approche relie réflexion stratégique et réalités du terrain, avec des recommandations concrètes et adaptées aux moyens disponibles.",
    ],
    prestations: [
      "Définition du positionnement et de l'offre.",
      "Conseil en communication et en promotion territoriale.",
      "Accompagnement de projets touristiques et événementiels.",
      "Préparation de dossiers de présentation et de sponsoring.",
      "Stratégie de partenariats et mise en relation professionnelle.",
      "Organisation de missions de prospection.",
      "Élaboration de plans d'action et suivi de leur mise en œuvre.",
    ],
    ctaLabel: "Prendre rendez-vous",
    seoDescription:
      "Conseil à Dakhla et au Maroc\u00A0: positionnement, partenariats, projets touristiques et événementiels avec ATLANTIC CORRIDOR.",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const serviceSelectOptions = [
  ...services.map((service) => ({
    value: service.slug,
    label: service.title,
  })),
  { value: "autre", label: "Autre" },
] as const;
