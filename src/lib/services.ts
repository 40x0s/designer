export type Service = {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  image?: string;
};

export const services: Service[] = [
  {
    index: "01",
    title: "Branding",
    description:
      "Strategy-led identities that give ambitious companies a distinct, ownable voice — from naming and logo systems to full visual languages and guidelines.",
    deliverables: ["Brand strategy", "Identity design", "Art direction", "Brand guidelines"],
    image: "/images/cover-lumen.jpg",
  },
  {
    index: "02",
    title: "UI/UX Design",
    description:
      "Interfaces that feel effortless. We design digital products end-to-end — research, wireframes, design systems, and polished, production-ready UI.",
    deliverables: ["Product design", "Design systems", "Prototyping", "Web & mobile apps"],
    image: "/images/cover-obsidian.jpg",
  },
  {
    index: "03",
    title: "Social Media Design",
    description:
      "Scroll-stopping content systems engineered for culture. Templates, campaigns, and motion that keep brands top-of-feed and top-of-mind.",
    deliverables: ["Content systems", "Campaign design", "Motion & animation", "Templates & toolkits"],
    image: "/images/cover-arcane.jpg",
  },
  {
    index: "04",
    title: "Creative Direction",
    description:
      "A single, confident point of view across every touchpoint — guiding photography, film, and design so a brand shows up unmistakably everywhere.",
    deliverables: ["Creative strategy", "Campaign direction", "Photography & film", "Launch support"],
    image: "/images/cover-forma.jpg",
  },
];
