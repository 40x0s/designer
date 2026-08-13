export type NavLink = {
  label: string;
  href: string;
};

export const site = {
  name: "AUREA",
  legalName: "Aurea Creative Studio",
  tagline: "Independent creative studio",
  description:
    "Aurea is an independent creative studio crafting brand identities, digital products, and campaigns for ambitious companies worldwide.",
  email: "hello@aurea.studio",
  phone: "+1 (212) 555-0134",
  location: "New York · Lisbon",
  established: "2016",
  url: "https://aurea.studio",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export type SocialLink = {
  label: string;
  href: string;
  short: string;
};

export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com", short: "IG" },
  { label: "Dribbble", href: "https://dribbble.com", short: "DR" },
  { label: "Behance", href: "https://behance.net", short: "BE" },
  { label: "LinkedIn", href: "https://linkedin.com", short: "IN" },
  { label: "X (Twitter)", href: "https://x.com", short: "X" },
];
