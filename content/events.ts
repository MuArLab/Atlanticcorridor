import type { Text } from "@/content/translations";

export type UpcomingEvent = {
  title: string;
  /** Dates affichées sur la carte. */
  dates: Text;
  /** Premier et dernier jour, au format AAAA-MM-JJ. */
  start: string;
  end: string;
  /** Bannière 960 x 540 portant le logo de l'événement, même format pour tous. */
  banner: string;
  /** Site de l'événement, page de présentation ou PDF. */
  href: string;
};

/** Un événement disparaît de l'accueil le lendemain de sa date de fin. */
const events: UpcomingEvent[] = [
  {
    title: "Smara Discovery Experience",
    dates: "19 au 22 mars 2027",
    start: "2027-03-19",
    end: "2027-03-22",
    banner: "/images/module-smara-discovery-2027.jpg",
    href: "/evenements/smara-discovery-experience",
  },
  {
    title: "Smara Eco Race",
    dates: "14 au 17 mai 2027",
    start: "2027-05-14",
    end: "2027-05-17",
    banner: "/images/module-smara-eco-race-2027.jpg",
    href: "https://www.smaraecorace.com",
  },
  {
    title: "Raid Tanja Lagouira",
    dates: "29 octobre au 7 novembre 2027",
    start: "2027-10-29",
    end: "2027-11-07",
    banner: "/images/module-raid-2027.jpg",
    href: "https://www.raidtanjalagouira.ma",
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
    }));
}
