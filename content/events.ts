export type UpcomingEvent = {
  title: string;
  /** Dates affichées sur la carte. */
  dates: string;
  /** Premier et dernier jour, au format AAAA-MM-JJ. */
  start: string;
  end: string;
  summary: string;
  /** Information limitée dans le temps, masquée après la date `until`. */
  notice?: { text: string; until: string };
  /** Affiche de l'événement, montrée en entier quel que soit son format. */
  poster: { src: string; alt: string; width: number; height: number };
  /** Site de l'événement, page de présentation ou PDF. */
  link: { href: string; label: string };
};

/** Un événement disparaît de l'accueil le lendemain de sa date de fin. */
const events: UpcomingEvent[] = [
  {
    title: "Smara Eco Race",
    dates: "14 au 17 mai 2027",
    start: "2027-05-14",
    end: "2027-05-17",
    summary:
      "Édition inaugurale à Es-Smara, au départ de Casablanca. Quatre jours de quad et de buggy, de gravures rupestres et de nuits sous les étoiles.",
    poster: {
      src: "/images/affiche-smara-eco-race-2027.jpg",
      alt: "Affiche de Smara Eco Race, du 14 au 17 mai 2027 à Es-Smara",
      width: 1261,
      height: 1261,
    },
    link: {
      href: "https://www.smaraecorace.com",
      label: "Découvrir Smara Eco Race",
    },
  },
  {
    title: "Raid Tanja Lagouira",
    dates: "29 octobre au 7 novembre 2027",
    start: "2027-10-29",
    end: "2027-11-07",
    summary:
      "La traversée du Maroc, du Nord au Sud\u00A0: une expérience de vie, pas une course.",
    notice: {
      text: "Inscriptions ouvertes jusqu’au 8 juillet 2027, places limitées.",
      until: "2027-07-08",
    },
    poster: {
      src: "/images/affiche-raid-2027.jpg",
      alt: "Affiche du 17e Raid Tanja Lagouira, du 29 octobre au 7 novembre 2027",
      width: 1287,
      height: 1820,
    },
    link: {
      href: "https://www.raidtanjalagouira.ma",
      label: "Découvrir le raid",
    },
  },
];

/** Événements en cours ou à venir, du plus proche au plus lointain. */
export function getUpcomingEvents(now = new Date()) {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Casablanca",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  return events
    .filter((event) => event.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((event) => ({
      ...event,
      ongoing: event.start <= today,
      notice:
        event.notice && event.notice.until >= today ? event.notice : undefined,
    }));
}
