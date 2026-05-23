import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Orbit Technologies" },
      {
        name: "description",
        content:
          "Premium web development, UI/UX, cinematic video editing, AI video and imagery, branding, graphic design, social content, and digital marketing.",
      },
      { property: "og:title", content: "Services — Orbit Technologies" },
      {
        property: "og:description",
        content:
          "A full creative-technology stack: web, UI/UX, AI video & imagery, branding, content, and marketing.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    title: "Premium Website Development",
    copy: "Hand-coded, performance-obsessed sites built on modern stacks. Engineered for SEO, scaled for global traffic.",
    deliverables: ["Custom front-end", "Headless CMS", "E-commerce", "Edge & SSR"],
  },
  {
    title: "UI/UX Design",
    copy: "Interfaces with editorial restraint. Considered hierarchy, deliberate motion, and a typographic point of view.",
    deliverables: ["Product design", "Design systems", "Prototyping", "Motion specs"],
  },
  {
    title: "Cinematic Video Editing",
    copy: "Story-led edits with film-grade color, pacing, and sound design. Hero films, product cinema, social cutdowns.",
    deliverables: ["Brand films", "Product spots", "Color grading", "Sound design"],
  },
  {
    title: "AI Video Creation",
    copy: "End-to-end AI video — concept, prompt direction, neural footage, and edit. Frontier tools, taste-led output.",
    deliverables: ["Veo / Sora direction", "AI commercials", "Synthetic actors", "Storyboards"],
  },
  {
    title: "AI Image Generation",
    copy: "Bespoke visual systems built with generative models, art-directed to your brand voice — never generic.",
    deliverables: ["Campaign visuals", "Editorial sets", "Concept art", "Style frames"],
  },
  {
    title: "Branding",
    copy: "Identity systems that hold up across every surface — from a 24px favicon to a billboard in Dubai.",
    deliverables: ["Logo systems", "Visual identity", "Brand guidelines", "Naming"],
  },
  {
    title: "Graphic Design",
    copy: "Print, packaging, decks, and editorial — designed with the same rigor as our digital product work.",
    deliverables: ["Print", "Packaging", "Editorial", "Pitch decks"],
  },
  {
    title: "Social Media Content",
    copy: "Native-feeling content systems that scale — for founders, brands, and creators who refuse to look like everyone else.",
    deliverables: ["Content systems", "Reels & shorts", "Carousels", "Templates"],
  },
  {
    title: "Digital Marketing",
    copy: "Performance and brand marketing that compounds — paid, organic, and lifecycle, treated as one discipline.",
    deliverables: ["Paid social & search", "SEO", "Lifecycle email", "Analytics"],
  },
  {
    title: "Creative Direction",
    copy: "A senior eye across your visual program — campaigns, launches, and rebrands, held to a single coherent vision.",
    deliverables: ["Campaign direction", "Art direction", "Launch strategy", "Brand voice"],
  },
];

export default function _() {
  return null;
}

function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-24 cinematic-glow">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8 block">
              Capabilities
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-medium italic leading-[0.95] text-balance max-w-[20ch]">
              A full creative-technology stack.
            </h1>
            <p className="text-muted-foreground text-lg max-w-[55ch] mt-10 leading-relaxed text-pretty">
              We work as a single creative system — design, engineering, film,
              and AI under one roof. Most clients engage us across three or four
              of the capabilities below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 border-t hairline">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x hairline border-y hairline">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 80}>
                <article className="p-10 md:p-14 group hover:bg-secondary/40 transition-colors duration-500 h-full">
                  <div className="flex items-baseline gap-6 mb-6">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif italic text-3xl md:text-4xl font-medium">
                      {s.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-pretty max-w-[55ch] mb-8">
                    {s.copy}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="text-[11px] uppercase tracking-widest px-3 py-1.5 rounded-full border hairline text-muted-foreground"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="font-serif italic text-4xl md:text-5xl mb-8 leading-tight">
              Considering an engagement?
            </h2>
            <p className="text-muted-foreground mb-10">
              We take on a small number of partners each quarter. The earliest
              way to begin is a short brief.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full text-sm font-medium"
            >
              Start a brief
              <span className="w-4 h-px bg-background" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
