export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "Web" | "AI Video" | "Branding" | "AI Visuals" | "Marketing" | "UI/UX";
  year: string;
  summary: string;
  image: string;
  services: string[];
};

import aethelgard from "@/assets/work-aethelgard.jpg";
import lumina from "@/assets/work-lumina.jpg";
import fashion from "@/assets/work-fashion.jpg";
import saas from "@/assets/work-saas.jpg";
import branding from "@/assets/work-branding.jpg";
import video from "@/assets/work-video.jpg";

export const projects: Project[] = [
  {
    slug: "aethelgard",
    title: "Aethelgard",
    client: "Aethelgard Horology",
    category: "Web",
    year: "2025",
    summary:
      "A flagship digital boutique for an independent watchmaker — cinematic product cinema, weighted typography, and a checkout choreographed like a concierge.",
    image: aethelgard,
    services: ["Premium Web Dev", "UI/UX Design", "Motion Direction"],
  },
  {
    slug: "lumina-arch",
    title: "Lumina Arch",
    client: "Lumina Architecture",
    category: "Branding",
    year: "2025",
    summary:
      "Identity system, art direction and AI-rendered environments for a contemporary architecture studio working between Milan and Dubai.",
    image: lumina,
    services: ["Branding", "AI Visuals", "Creative Direction"],
  },
  {
    slug: "maison-noir",
    title: "Maison Noir",
    client: "Maison Noir Atelier",
    category: "UI/UX",
    year: "2025",
    summary:
      "An editorial commerce experience for a couture atelier — long-form storytelling threaded through every product page.",
    image: fashion,
    services: ["UI/UX Design", "Premium Web Dev", "Graphic Design"],
  },
  {
    slug: "aether-engine",
    title: "Aether Engine",
    client: "Aether AI",
    category: "Web",
    year: "2024",
    summary:
      "Product surface and brand language for a generative video platform — restrained interface, expressive motion vocabulary.",
    image: saas,
    services: ["UI/UX Design", "Premium Web Dev", "Branding"],
  },
  {
    slug: "north-quarter",
    title: "North Quarter",
    client: "North Quarter Studio",
    category: "Branding",
    year: "2024",
    summary:
      "End-to-end identity, print system, and digital launch for a multidisciplinary design studio.",
    image: branding,
    services: ["Branding", "Graphic Design", "Creative Direction"],
  },
  {
    slug: "velocity-ad",
    title: "Velocity",
    client: "Velocity Motors",
    category: "AI Video",
    year: "2025",
    summary:
      "AI-generated cinematic spot for a luxury EV launch — script, storyboards, neural footage and edit, delivered in under three weeks.",
    image: video,
    services: ["AI Video Creation", "Video Editing", "Creative Direction"],
  },
];

export const categories: Array<Project["category"] | "All"> = [
  "All",
  "Web",
  "UI/UX",
  "AI Video",
  "AI Visuals",
  "Branding",
  "Marketing",
];
