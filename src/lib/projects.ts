export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  service: string;
  year: string;
  location: string;
  cover: ProjectImage;
  gallery: ProjectImage[];
  excerpt: string;
  summary: string;
  accent: string;
  tags: string[];
  overview: string;
  problem: string;
  solution: string;
  process: { title: string; description: string }[];
  tools: string[];
  results: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "lumen-skin",
    title: "Lumen",
    client: "Lumen Skin",
    category: "Brand Identity",
    service: "Branding",
    year: "2025",
    location: "Los Angeles",
    cover: {
      src: "/images/cover-lumen.jpg",
      alt: "Lumen luxury skincare — dark amber glass bottles with gold accents",
    },
    gallery: [
      {
        src: "/images/detail-lumen.jpg",
        alt: "Lumen packaging close-up — embossed gold serif logotype on glass",
        caption: "Embossed packaging system across the core range",
      },
    ],
    excerpt:
      "A warm, editorial identity for a clinical-grade skincare line built on ritual, restraint, and light.",
    summary:
      "Rebranding a luxury skincare line into a cult object of the modern vanity.",
    accent: "#e6b878",
    tags: ["Identity", "Packaging", "Art Direction"],
    overview:
      "Lumen Skin came to us as a science-led skincare brand with premium formulas and a drugstore presence. They needed an identity that could carry clinical credibility into the luxury space — one that felt warm, human, and quietly indulgent, while justifying a 3× price repositioning.",
    problem:
      "The existing brand leaned on cold, clinical blues and overused 'clean beauty' clichés. It was invisible on shelf and online, with packaging that undermined the quality of the product inside and no system for a growing line of SKUs.",
    solution:
      "We built a warm, editorial identity around the idea of 'light as ritual' — an amber-gold palette, a refined serif wordmark, and a modular packaging system that scales from single serum to full routine. Photography direction moved from white-box studio shots to chiaroscuro, sun-drenched stills that turn each product into an object of desire.",
    process: [
      {
        title: "Discover",
        description:
          "Stakeholder interviews, category audit, and customer research to map the emotional territory between 'clinical' and 'luxury'.",
      },
      {
        title: "Define",
        description:
          "Brand strategy and positioning — articulating the promise 'ritual over routine' and a visual moodboard of warm light and precious materials.",
      },
      {
        title: "Design",
        description:
          "Wordmark and monogram, color and typographic systems, then a full packaging suite: bottles, boxes, and unboxing experience.",
      },
      {
        title: "Deliver",
        description:
          "A 120-page brand guideline, print-ready artwork, and a photography direction deck handed to their in-house content team.",
      },
    ],
    tools: ["Figma", "Illustrator", "Cinema 4D", "Capture One"],
    results: [
      { value: "+212%", label: "Conversion rate lift" },
      { value: "3.2×", label: "Average order value" },
      { value: "48h", label: "First drop sell-out" },
    ],
  },
  {
    slug: "obsidian-pay",
    title: "Obsidian",
    client: "Obsidian Pay",
    category: "Product Design",
    service: "UI/UX Design",
    year: "2025",
    location: "London",
    cover: {
      src: "/images/cover-obsidian.jpg",
      alt: "Obsidian Pay fintech app — dark interface on a floating device",
    },
    gallery: [
      {
        src: "/images/detail-obsidian.jpg",
        alt: "Obsidian Pay dashboard and cards — dark UI screens",
        caption: "Dashboard and card management flows",
      },
    ],
    excerpt:
      "A private, premium banking app designed to make high-net-worth money management feel calm and effortless.",
    summary:
      "Designing a wealth-management product that trades clutter for clarity.",
    accent: "#8f9cff",
    tags: ["Product", "Design System", "Mobile"],
    overview:
      "Obsidian Pay is a private banking platform for high-net-worth individuals. They briefed us to design a mobile-first product that could handle genuinely complex financial data — multi-currency portfolios, private equity, tax summaries — while feeling as calm as a well-edited magazine.",
    problem:
      "Existing fintech conventions cram dashboards with data and dark patterns. Obsidian's beta tested poorly with its audience: users felt anxious, lost, and unsure whether they were looking at the right numbers. Churn after first login was over 60%.",
    solution:
      "We designed a 'quiet wealth' interface — deep charcoal surfaces, generous whitespace, and a serif-led typographic hierarchy that guides the eye. Information is progressively disclosed behind a single focus screen, and motion is used sparingly to communicate state, never to decorate. A 300-component design system now powers web and native apps from one source of truth.",
    process: [
      {
        title: "Discover",
        description:
          "Ethnographic interviews with 20 private-banking clients, a heuristic audit, and a full teardown of the existing beta.",
      },
      {
        title: "Define",
        description:
          "Information architecture and a 'one screen, one question' principle, validated through rapid paper prototypes.",
      },
      {
        title: "Design",
        description:
          "High-fidelity flows, a tokenized design system, and interactive prototypes tested with real portfolio data.",
      },
      {
        title: "Deliver",
        description:
          "A documented component library, accessibility annotations, and handoff support alongside their engineering team.",
      },
    ],
    tools: ["Figma", "Principle", "Storybook", "Notion"],
    results: [
      { value: "-61%", label: "First-login churn" },
      { value: "9.2", label: "App store rating" },
      { value: "4.8s", label: "Avg. task completion" },
    ],
  },
  {
    slug: "vela-atelier",
    title: "Vela",
    client: "Vela Atelier",
    category: "Web Design",
    service: "UI/UX Design",
    year: "2024",
    location: "Paris",
    cover: {
      src: "/images/cover-vela.jpg",
      alt: "Vela Atelier fashion e-commerce — editorial dark lookbook",
    },
    gallery: [
      {
        src: "/images/detail-vela.jpg",
        alt: "Vela Atelier editorial fashion photography detail",
        caption: "Editorial lookbook art direction",
      },
    ],
    excerpt:
      "An editorial e-commerce experience for a Parisian fashion house that treats every product like a piece in an exhibition.",
    summary:
      "Turning a fashion boutique into a digital gallery that sells.",
    accent: "#c9b6e4",
    tags: ["E-commerce", "Art Direction", "Webflow"],
    overview:
      "Vela Atelier is an independent Parisian fashion house known for sculptural tailoring. Their old store was a generic template that flattened their product into thumbnails. They wanted a digital flagship that felt as considered as their boutiques — and that sold without shouting.",
    problem:
      "A dated Shopify theme, slow load times, and imagery that didn't match the brand's in-store experience. Online sales accounted for only 12% of revenue, and the site actively diluted a hard-won reputation for taste.",
    solution:
      "We designed a gallery-like storefront: oversized editorial imagery, asymmetric grids, and typography that echoes the house's print invitations. Every collection page is art-directed rather than templated. A custom product viewer and single-page checkout reduced friction while preserving atmosphere. The result feels less like shopping and more like browsing a museum you can buy from.",
    process: [
      {
        title: "Discover",
        description:
          "Store visits in Paris, interviews with the creative director, and analysis of where the online journey lost the in-store magic.",
      },
      {
        title: "Define",
        description:
          "A content-first wireframe system and an 'editorial commerce' pattern language, stress-tested across device sizes.",
      },
      {
        title: "Design",
        description:
          "Art-directed page templates, a motion language for transitions, and a refined typographic scale.",
      },
      {
        title: "Deliver",
        description:
          "A production-ready build with a component system the internal team can extend, plus a photography guide.",
      },
    ],
    tools: ["Figma", "Webflow", "After Effects", "Shopify"],
    results: [
      { value: "+340%", label: "Online revenue" },
      { value: "4.1×", label: "Time on site" },
      { value: "2.6s→0.9s", label: "Load time" },
    ],
  },
  {
    slug: "forma-exhibition",
    title: "Forma",
    client: "Forma Gallery",
    category: "Creative Direction",
    service: "Creative Direction",
    year: "2024",
    location: "Milan",
    cover: {
      src: "/images/cover-forma.jpg",
      alt: "Forma Gallery — sculptural exhibition identity with bold typography",
    },
    gallery: [],
    excerpt:
      "Creative direction for a contemporary art exhibition — an identity built from negative space and monumental type.",
    summary:
      "Directing the identity of a contemporary art exhibition across print, space, and screen.",
    accent: "#e8896a",
    tags: ["Art Direction", "Campaign", "Print"],
    overview:
      "Forma Gallery asked us to direct the identity of 'Negative Space', a group exhibition of seven sculptors working with absence and void. The brief: create a visual system that unites wildly different artists without flattening their work, and that lives as confidently in a gallery as on a billboard.",
    problem:
      "Seven artists, no shared style, one exhibition title. The risk was a neutral identity that said nothing — or a loud one that shouted over the art. The gallery also needed a system flexible enough for 40+ deliverables produced on a tight, six-week timeline.",
    solution:
      "We built the identity from the concept itself: type set in negative space, a near-monochrome palette, and a modular grid where artworks breathe. Monumental typography carries the system across posters, catalogs, wayfinding, and social, while a single signal color marks key dates. The identity frames the art rather than competing with it.",
    process: [
      {
        title: "Discover",
        description:
          "Studio visits with each artist, gallery walkthroughs, and a curatorial workshop to distill the exhibition's thesis.",
      },
      {
        title: "Define",
        description:
          "A creative territory built on 'void as voice', a type-led visual direction, and a deliverable map.",
      },
      {
        title: "Design",
        description:
          "Posters, catalog, tickets, wayfinding, and a motion toolkit for digital promotion.",
      },
      {
        title: "Deliver",
        description:
          "Production oversight with print partners and a usage guide for the gallery's extended run.",
      },
    ],
    tools: ["InDesign", "Illustrator", "After Effects", "Figma"],
    results: [
      { value: "18k", label: "Visitors in 3 weeks" },
      { value: "40+", label: "Print deliverables" },
      { value: "3", label: "Press features" },
    ],
  },
  {
    slug: "nova-sounds",
    title: "Nova Sounds",
    client: "Nova Sounds",
    category: "Brand Identity",
    service: "Branding",
    year: "2024",
    location: "Berlin",
    cover: {
      src: "/images/cover-nova.jpg",
      alt: "Nova Sounds audio brand — headphones with glowing waveform",
    },
    gallery: [],
    excerpt:
      "A synesthetic identity for an audio label where sound is made visible — waveform, light, and type in motion.",
    summary:
      "Branding an audio label around the idea that you can see the sound.",
    accent: "#7ce0c3",
    tags: ["Identity", "Motion", "Packaging"],
    overview:
      "Nova Sounds is a Berlin-based label for electronic and ambient music. They wanted an identity as fluid as the music itself — one that could adapt across album art, vinyl, a streaming platform, and live events without ever repeating itself.",
    problem:
      "The label had no visual identity beyond a text logo, and its releases — however strong musically — were getting lost in crowded streaming grids. Artists wanted individuality; the label wanted coherence. The two goals were treated as opposites.",
    solution:
      "We created a generative identity: the Nova mark is a waveform rendered in light, and every release re-synthesizes it from that record's own audio. A core logotype anchors the system while color, motion, and layout shift per release. The result is an identity that is unmistakably Nova, yet never the same twice.",
    process: [
      {
        title: "Discover",
        description:
          "Listening sessions with the founders, a survey of 30 artists on the roster, and a mapping of the label's ecosystem.",
      },
      {
        title: "Define",
        description:
          "A generative-brand strategy — 'sound made visible' — and rules for how much each release may flex the system.",
      },
      {
        title: "Design",
        description:
          "The waveform mark, a kinetic type system, album art templates, and a motion toolkit for streaming and social.",
      },
      {
        title: "Deliver",
        description:
          "A web-based generator that lets the label mint bespoke art from any track, plus full guidelines.",
      },
    ],
    tools: ["Figma", "Processing", "After Effects", "Blender"],
    results: [
      { value: "+160%", label: "Streaming growth" },
      { value: "12", label: "Releases rebranded" },
      { value: "1st", label: "Beatport feature" },
    ],
  },
  {
    slug: "arcane-campaign",
    title: "Arcane",
    client: "Maison Arcane",
    category: "Social Media",
    service: "Social Media Design",
    year: "2025",
    location: "Florence",
    cover: {
      src: "/images/cover-arcane.jpg",
      alt: "Maison Arcane fragrance campaign — moody social media key visual",
    },
    gallery: [],
    excerpt:
      "A launch campaign for a niche fragrance house — a dark, cinematic social system that sold out a scent in two weeks.",
    summary:
      "Building a fragrance launch that lived entirely in the feed — and won it.",
    accent: "#e6b878",
    tags: ["Campaign", "Social", "Motion"],
    overview:
      "Maison Arcane, a niche Florentine fragrance house, briefed us on the launch of 'Noir d'Encens', a limited scent. With no retail presence and a modest budget, the entire launch would live on social. They needed a campaign that felt like cinema, not content.",
    problem:
      "Fragrance marketing on social is crowded with the same tropes — perfume bottles, celebrity faces, 'sensual' clichés. Arcane's audience is media-literate and allergic to advertising. The challenge was to make a campaign they would choose to watch and share.",
    solution:
      "We designed a serialized, chapter-based campaign — six short films released over three weeks, each ending on a cliffhanger. A dark, chiaroscuro visual system, bespoke typography, and a teaser grid that built anticipation before a single bottle was shown. By reveal day, the waitlist had grown to 40,000, and the scent sold out in two weeks.",
    process: [
      {
        title: "Discover",
        description:
          "Deep dives into fragrance communities, competitor teardowns, and a narrative workshop with the perfumer.",
      },
      {
        title: "Define",
        description:
          "A campaign architecture — chapters, release cadence, and a 'show nothing until you must' principle.",
      },
      {
        title: "Design",
        description:
          "Key visuals, a teaser grid system, motion stills, and a 60-asset toolkit for the internal social team.",
      },
      {
        title: "Deliver",
        description:
          "A content calendar, animation templates, and a launch-day playbook coordinated across channels.",
      },
    ],
    tools: ["After Effects", "Premiere", "Figma", "Cinema 4D"],
    results: [
      { value: "40k", label: "Waitlist sign-ups" },
      { value: "2wks", label: "To sell out" },
      { value: "18M", label: "Campaign impressions" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
