import { createFileRoute, Link } from "@tanstack/react-router";
import heroOrb from "@/assets/hero-orb.jpg";
import serviceCinematic from "@/assets/service-cinematic.jpg";
import serviceAi from "@/assets/service-ai.jpg";
import galleryCharacter from "@/assets/gallery-character.jpg";
import gallerySilk from "@/assets/gallery-silk.jpg";
import galleryGeometry from "@/assets/gallery-geometry.jpg";
import galleryMonolith from "@/assets/gallery-monolith.jpg";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orbit Technologies — Cinematic digital studio" },
      {
        name: "description",
        content:
          "A premium creative technology studio crafting cinematic websites, AI-powered video, and brand systems for ambitious modern companies.",
      },
      { property: "og:title", content: "Orbit Technologies — Cinematic digital studio" },
      {
        property: "og:description",
        content:
          "A premium creative technology studio crafting cinematic websites, AI-powered video, and brand systems.",
      },
      { property: "og:image", content: heroOrb },
      { name: "twitter:image", content: heroOrb },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = projects.slice(0, 2);
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden cinematic-glow">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8 block">
                Muhammad Usman &nbsp;·&nbsp; Global Studio
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.95] text-balance mb-12 font-medium italic">
                Crafting Digital<br />Gravitas
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-muted-foreground text-base sm:text-lg max-w-[42ch] text-pretty mb-12">
                Orbit Technologies is a premium creative collective building
                high-end digital experiences where technology meets cinematic
                storytelling.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="flex items-center gap-4 flex-wrap justify-center">
                <Link
                  to="/work"
                  className="bg-foreground text-background text-sm px-6 py-3 rounded-full font-medium transition-transform hover:-translate-y-0.5"
                >
                  View showcase
                </Link>
                <Link
                  to="/services"
                  className="flex items-center gap-2 py-2 pr-4 pl-2 text-sm font-medium group transition-colors hover:text-muted-foreground"
                >
                  <span className="size-8 rounded-full border hairline grid place-items-center group-hover:border-foreground/40 transition-colors">
                    <span className="size-1.5 bg-foreground rounded-full orbit-pulse" />
                  </span>
                  Our services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={400} className="mt-24 max-w-7xl mx-auto px-6">
          <div className="w-full aspect-[21/9] overflow-hidden rounded-[min(1.4vw,28px)] ring-1 ring-foreground/5">
            <img
              src={heroOrb}
              alt="Cinematic chrome orb suspended in a bright studio"
              width={1920}
              height={896}
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Featured Work */}
      <section className="py-32 bg-secondary/50 border-y hairline">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex items-end justify-between gap-8">
          <Reveal>
            <div className="max-w-[44ch]">
              <h2 className="font-serif text-4xl md:text-5xl mb-6 text-balance font-medium italic">
                Selected Narratives
              </h2>
              <p className="text-muted-foreground text-sm text-pretty leading-relaxed">
                Focusing on premium brands that demand a sophisticated digital
                presence and seamless motion choreography.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Link
              to="/work"
              className="text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              All work →
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 120} className={i === 1 ? "md:translate-y-12" : ""}>
              <Link to="/work" className="group block">
                <div className="overflow-hidden rounded-[min(1vw,16px)] mb-6 ring-1 ring-foreground/5">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1216}
                    height={1504}
                    className="w-full aspect-[4/5] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-medium tracking-tight mb-1">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{p.services.slice(0, 2).join(" · ")}</p>
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    {p.year}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services Sticky */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="lg:sticky lg:top-32 h-fit">
            <Reveal>
              <h2 className="font-serif text-5xl mb-8 leading-tight italic font-medium">
                Modern Digital<br />Craftsmanship
              </h2>
              <p className="text-muted-foreground text-lg max-w-[35ch] text-pretty leading-relaxed mb-12">
                We operate at the intersection of aesthetic precision and
                technical excellence.
              </p>
              <div className="flex flex-col">
                {[
                  "Experience Design",
                  "Cinematic Production",
                  "AI-Enhanced Content",
                  "Brand Systems",
                ].map((label, i) => (
                  <div
                    key={label}
                    className="flex items-center gap-6 text-sm font-medium py-4 border-b hairline"
                  >
                    <span className="text-muted-foreground/60 font-mono text-xs">
                      0{i + 1}
                    </span>
                    {label}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-24">
            {[
              {
                img: serviceCinematic,
                title: "Cinematic Editing",
                copy: "Transforming raw footage into evocative narratives. We apply color grading and pacing logic borrowed from independent cinema to every frame we produce.",
              },
              {
                img: serviceAi,
                title: "AI-Powered Creativity",
                copy: "Leveraging frontier generative models — Veo, Sora, Midjourney — to produce visuals and video that traditionally required studio resources, kept boutique in taste.",
              },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="w-full aspect-[4/3] mb-8 overflow-hidden rounded-[min(1vw,16px)] ring-1 ring-foreground/5">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-xl font-medium mb-4">{s.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[48ch] text-pretty">
                  {s.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI Gallery Teaser */}
      <section className="py-32 bg-[oklch(0.16_0.005_286)] text-zinc-100">
        <div className="max-w-7xl mx-auto px-6 text-center mb-20">
          <Reveal>
            <h2 className="font-serif text-5xl md:text-6xl mb-6 italic font-medium">
              The Orbit Gallery
            </h2>
            <p className="text-zinc-400 text-xs tracking-[0.3em] uppercase">
              AI Generated · Emotionally Charged
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-1 px-1">
          {[
            { img: galleryCharacter, span: "col-span-12 md:col-span-8", aspect: "aspect-video" },
            { img: gallerySilk, span: "col-span-6 md:col-span-4", aspect: "aspect-square" },
            { img: galleryGeometry, span: "col-span-6 md:col-span-4", aspect: "aspect-square" },
            { img: galleryMonolith, span: "col-span-12 md:col-span-8", aspect: "aspect-video" },
          ].map((g, i) => (
            <div key={i} className={g.span}>
              <div className={`relative w-full ${g.aspect} overflow-hidden ring-1 ring-white/5`}>
                <img
                  src={g.img}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link
            to="/gallery"
            className="border border-white/15 px-8 py-3 rounded-full text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
          >
            Enter immersive gallery
          </Link>
        </div>
      </section>

      {/* About / Founder */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <Reveal className="w-full lg:w-1/2">
              <div className="relative">
                <div className="w-full aspect-[4/5] overflow-hidden rounded-[min(1vw,24px)] ring-1 ring-foreground/5">
                  <img
                    src={new URL("@/assets/founder.jpg", import.meta.url).href}
                    alt="Muhammad Usman, founder of Orbit Technologies"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-background border hairline p-8 rounded-[min(1vw,16px)] hidden lg:block soft-shadow max-w-xs">
                  <p className="text-2xl font-serif italic mb-3 leading-snug">
                    "Design is storytelling in its most silent form."
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    Muhammad Usman · CEO
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100} className="w-full lg:w-1/2 space-y-8">
              <h2 className="font-serif text-5xl font-medium italic">The Visionary Path</h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-[40ch] text-pretty">
                Founded by Muhammad Usman, Orbit Technologies was built on the
                belief that digital presence should feel as weighted and
                intentional as physical craftsmanship.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-[42ch] text-pretty">
                We don't just build websites — we direct cinematic artifacts.
                Every pixel is choreographed to guide attention through a
                narrative that evokes trust, taste, and premium authority.
              </p>
              <div className="pt-6 flex gap-12">
                <div>
                  <div className="text-3xl font-serif italic mb-1">40+</div>
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    Global brands
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif italic mb-1">12</div>
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    Industries served
                  </div>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-sm font-medium pt-4"
              >
                Read the studio story
                <span className="w-6 h-px bg-foreground" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
