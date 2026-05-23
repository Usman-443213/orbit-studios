import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import character from "@/assets/gallery-character.jpg";
import silk from "@/assets/gallery-silk.jpg";
import geometry from "@/assets/gallery-geometry.jpg";
import monolith from "@/assets/gallery-monolith.jpg";
import city from "@/assets/gallery-city.jpg";
import chrome from "@/assets/gallery-chrome.jpg";
import orb from "@/assets/hero-orb.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "AI Gallery — Orbit Technologies" },
      {
        name: "description",
        content:
          "An immersive gallery of AI-generated cinematic films, visuals, characters, and commercial work from Orbit Technologies.",
      },
      { property: "og:title", content: "AI Gallery — Orbit Technologies" },
      {
        property: "og:description",
        content: "Cinematic AI films, visuals, and characters from Orbit Technologies.",
      },
      { property: "og:image", content: character },
      { name: "twitter:image", content: character },
    ],
  }),
  component: GalleryPage,
});

type Item = {
  src: string;
  title: string;
  kind: "Film Still" | "Character" | "Environment" | "Texture" | "Commercial" | "Concept";
  span: string;
  aspect: string;
};

const items: Item[] = [
  { src: character, title: "Aria · Character study 01", kind: "Character", span: "col-span-12 md:col-span-8", aspect: "aspect-video" },
  { src: silk, title: "Noir · Texture A", kind: "Texture", span: "col-span-6 md:col-span-4", aspect: "aspect-square" },
  { src: geometry, title: "Bauhaus · Geometry 04", kind: "Concept", span: "col-span-6 md:col-span-4", aspect: "aspect-square" },
  { src: monolith, title: "Monolith · Environment 09", kind: "Environment", span: "col-span-12 md:col-span-8", aspect: "aspect-video" },
  { src: city, title: "Velocity · Spot still", kind: "Commercial", span: "col-span-12 md:col-span-6", aspect: "aspect-video" },
  { src: chrome, title: "Mercury · Liquid form", kind: "Concept", span: "col-span-6 md:col-span-3", aspect: "aspect-square" },
  { src: orb, title: "Orb · Studio frame", kind: "Film Still", span: "col-span-6 md:col-span-3", aspect: "aspect-square" },
];

const filters = ["All", "Film Still", "Character", "Environment", "Commercial", "Concept", "Texture"] as const;

function GalleryPage() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? items : items.filter((i) => i.kind === active);

  return (
    <section className="bg-[oklch(0.14_0.005_286)] text-zinc-100">
      <div className="pt-40 pb-20 cinematic-glow">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-zinc-400 mb-8 block">
              The Orbit Gallery
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-medium italic leading-[0.95] text-balance max-w-[18ch]">
              Synthesized imagination.
            </h1>
            <p className="text-zinc-400 text-lg max-w-[50ch] mt-10 leading-relaxed text-pretty">
              A living archive of cinematic AI work — film stills, characters,
              environments, and commercial spots produced in our lab.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`text-[11px] uppercase tracking-widest px-4 py-2 rounded-full border transition-all ${
              active === f
                ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                : "border-white/10 text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-1 px-1 pb-24">
        {list.map((it) => (
          <div key={it.title} className={it.span}>
            <figure className={`group relative w-full ${it.aspect} overflow-hidden ring-1 ring-white/5`}>
              <img
                src={it.src}
                alt={it.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-sm font-medium">{it.title}</p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 mt-1">{it.kind}</p>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}
