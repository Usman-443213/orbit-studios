import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { projects, categories, type Project } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Orbit Technologies" },
      {
        name: "description",
        content:
          "Selected projects from Orbit Technologies — cinematic websites, AI video, branding, and product experiences for global clients.",
      },
      { property: "og:title", content: "Selected Work — Orbit Technologies" },
      {
        property: "og:description",
        content:
          "Cinematic websites, AI video, branding, and product experiences for global clients.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <>
      <section className="pt-40 pb-16 cinematic-glow">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8 block">
              Selected Work · 2024–2025
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-medium italic leading-[0.95] text-balance max-w-[18ch]">
              Studio diary, in frames.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-12 border-y hairline bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`text-[11px] uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-300 ${
                active === c
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto text-[11px] uppercase tracking-widest text-muted-foreground">
            {String(filtered.length).padStart(2, "0")} projects
          </span>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20">
          {filtered.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const offset = index % 2 === 1 ? "md:translate-y-12" : "";
  return (
    <Reveal delay={(index % 2) * 100} className={offset}>
      <article className="group">
        <div className="overflow-hidden rounded-[min(1vw,16px)] mb-6 ring-1 ring-foreground/5">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full aspect-[4/5] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-lg font-medium tracking-tight mb-1">{project.title}</h3>
            <p className="text-sm text-muted-foreground">
              {project.client} · {project.services.slice(0, 2).join(" · ")}
            </p>
          </div>
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground shrink-0">
            {project.category} · {project.year}
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed text-pretty mt-4 max-w-[55ch]">
          {project.summary}
        </p>
      </article>
    </Reveal>
  );
}
