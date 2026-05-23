import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import founder from "@/assets/founder.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Orbit Technologies" },
      {
        name: "description",
        content:
          "Orbit Technologies was founded by Muhammad Usman to build cinematic, modern, AI-enhanced digital experiences for premium brands worldwide.",
      },
      { property: "og:title", content: "About — Orbit Technologies" },
      {
        property: "og:description",
        content:
          "Founded by Muhammad Usman to build cinematic, AI-enhanced digital experiences for premium brands.",
      },
      { property: "og:image", content: founder },
      { name: "twitter:image", content: founder },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2023", title: "Genesis", copy: "Muhammad Usman begins freelancing — AI video, web, and brand design for international clients." },
  { year: "2024", title: "Studio formation", copy: "Orbit Technologies is founded as a creative-technology studio with a global remote team." },
  { year: "2025", title: "AI lab", copy: "The Orbit Gallery launches — a public archive of cinematic AI films, characters, and environments." },
];

const principles = [
  { n: "01", t: "Restraint is a feature", c: "Composition over decoration. Whitespace is a load-bearing material." },
  { n: "02", t: "Motion has meaning", c: "Every transition earns its frame. Animation guides — it does not perform." },
  { n: "03", t: "AI as instrument", c: "We use frontier models the way a director uses a camera: with taste and intent." },
  { n: "04", t: "Craft is the brief", c: "We choose fewer engagements and ship them at studio-grade quality." },
];

function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-24 cinematic-glow">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8 block">
              The Studio
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-medium italic leading-[0.95] text-balance max-w-[18ch]">
              A small studio for premium digital weight.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-24 border-t hairline">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-20 items-start">
          <Reveal className="w-full lg:w-1/2">
            <div className="relative">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-[min(1vw,24px)] ring-1 ring-foreground/5">
                <img
                  src={founder}
                  alt="Muhammad Usman, founder and CEO of Orbit Technologies"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-background border hairline p-8 rounded-[min(1vw,16px)] hidden lg:block soft-shadow max-w-xs">
                <p className="text-2xl font-serif italic mb-3 leading-snug">
                  "Design is storytelling in its most silent form."
                </p>
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Muhammad Usman · CEO &amp; Co-Founder
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="w-full lg:w-1/2 space-y-8">
            <h2 className="font-serif text-5xl font-medium italic">Founder &amp; Director</h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-[44ch] text-pretty">
              Muhammad Usman is a software engineer and AI content director who
              combines technical depth with a film-trained eye. He's an early
              user of Veo, runs monetized AI YouTube channels, and ships
              production web work for international brands.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-[48ch] text-pretty">
              Orbit Technologies is his studio — built around the belief that a
              digital presence should feel as weighted, intentional, and
              emotional as a great piece of cinema.
            </p>
            <div className="pt-6 grid grid-cols-2 gap-8 max-w-md">
              <div>
                <div className="text-3xl font-serif italic mb-1">40+</div>
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Global clients
                </div>
              </div>
              <div>
                <div className="text-3xl font-serif italic mb-1">2024</div>
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Studio founded
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-32 bg-secondary/40 border-y hairline">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <h2 className="font-serif text-5xl italic font-medium mb-16">
              Principles
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {principles.map((p, i) => (
              <Reveal key={p.n} delay={(i % 2) * 80}>
                <div className="border-t hairline pt-8">
                  <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
                  <h3 className="font-serif italic text-3xl mt-3 mb-4">{p.t}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed max-w-[50ch]">
                    {p.c}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <h2 className="font-serif text-5xl italic font-medium mb-16">Timeline</h2>
          </Reveal>
          <div className="space-y-12">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 80}>
                <div className="grid grid-cols-12 gap-8 border-t hairline pt-8">
                  <div className="col-span-12 md:col-span-2 font-mono text-sm text-muted-foreground">
                    {t.year}
                  </div>
                  <h3 className="col-span-12 md:col-span-3 font-serif italic text-2xl">
                    {t.title}
                  </h3>
                  <p className="col-span-12 md:col-span-7 text-muted-foreground leading-relaxed text-pretty">
                    {t.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
