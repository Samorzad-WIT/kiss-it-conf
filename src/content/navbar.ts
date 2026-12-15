import type { NavCta, NavLink } from "./types";

export const navLinks: NavLink[] = [
  { label: "DLACZEGO KISS IT PWr?", href: "#why-attend" },
  { label: "LOKALIZACJA", href: "#location" },
  { label: "GALERIA", href: "#photos" },
  { label: "PARTNERZY", href: "#partners" },
  { label: "PATRONI", href: "#patrons" },
  { label: "WSPÓŁPRACE BARTEROWE", href: "#bartery" },
  { label: "PRELEGENCI", href: "#speakers" },
  { label: "KONTAKT", href: "#footer" },
];

export const navCtas: NavCta[] = [
  {
    label: "REGULAMIN",
    href: "https://drive.google.com/file/d/11ShZk2KtLL_9rfIMzlHTtOwsGKagOuHh/view",
    variant: "outline",
  },
  {
    label: "ZAPISY",
    href: "https://eventownik.solvro.pl/kiss-it-pwr-2027",
    variant: "solid",
  },
];
