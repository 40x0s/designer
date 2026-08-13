export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const featuredTestimonial: Testimonial = {
  quote:
    "Aurea didn't just redesign our brand — they rebuilt how the entire market sees us. Within one quarter, our conversion rate doubled and investors started quoting our own identity back to us.",
  name: "Maya Chen",
  role: "Founder & CEO",
  company: "Lumen Skin",
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "The most considered studio we've ever worked with. Every decision had a reason, and the result feels inevitable — like our brand was always meant to look this way.",
    name: "Daniel Okafor",
    role: "VP Product",
    company: "Obsidian Pay",
  },
  {
    quote:
      "A rare mix of taste and rigor. They pushed us creatively while keeping every deadline, and the campaign outperformed everything we've shipped in five years.",
    name: "Sofia Marchetti",
    role: "Creative Lead",
    company: "Maison Arcane",
  },
  {
    quote:
      "Working with Aurea felt like adding a world-class design department overnight. Our social engagement tripled in the first month after launch.",
    name: "Jonas Berg",
    role: "CMO",
    company: "Nova Sounds",
  },
];
