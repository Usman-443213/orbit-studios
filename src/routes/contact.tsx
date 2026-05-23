import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Orbit Technologies" },
      {
        name: "description",
        content:
          "Start a brief with Orbit Technologies. We take on a small number of premium creative partnerships each quarter.",
      },
      { property: "og:title", content: "Contact — Orbit Technologies" },
      {
        property: "og:description",
        content:
          "Start a brief with Orbit Technologies — premium creative partnerships, limited each quarter.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="pt-40 pb-16 cinematic-glow">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8 block">
              Contact
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-medium italic leading-[0.95] text-balance max-w-[18ch]">
              Start a brief.
            </h1>
            <p className="text-muted-foreground text-lg max-w-[55ch] mt-10 leading-relaxed text-pretty">
              Tell us about your brand, your audience, and what success looks
              like. We respond personally within two working days.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 border-t hairline">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 space-y-12">
            <Reveal>
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Email
                </p>
                <a
                  href="mailto:hello@orbit.tech"
                  className="font-serif italic text-3xl hover:opacity-70 transition-opacity"
                >
                  hello@orbit.tech
                </a>
              </div>
              <div className="mt-12">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Studio
                </p>
                <p className="text-sm">Global · remote-first</p>
                <p className="text-sm text-muted-foreground mt-1">
                  HQ in Faisalabad · serving clients worldwide
                </p>
              </div>
              <div className="mt-12">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Engagements
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[36ch]">
                  Project, retainer, and creative direction engagements. Limited
                  intake each quarter.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={100}>
              {sent ? (
                <div className="border hairline rounded-[min(1vw,16px)] p-12 text-center">
                  <h2 className="font-serif italic text-4xl mb-4">Thank you.</h2>
                  <p className="text-muted-foreground">
                    Your brief is in our inbox. We'll respond within two working days.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Field label="Your name" name="name" required />
                    <Field label="Company" name="company" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Field label="Email" name="email" type="email" required />
                    <Field label="Budget" name="budget" placeholder="$10k – $50k" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                      Services
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {["Web", "UI/UX", "AI Video", "AI Visuals", "Branding", "Marketing", "Creative Direction"].map((s) => (
                        <label
                          key={s}
                          className="text-[11px] uppercase tracking-widest px-4 py-2 rounded-full border hairline cursor-pointer hover:bg-secondary transition-colors has-[:checked]:bg-foreground has-[:checked]:text-background has-[:checked]:border-foreground"
                        >
                          <input type="checkbox" name="services" value={s} className="sr-only" />
                          {s}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="brief"
                      className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3"
                    >
                      The brief
                    </label>
                    <textarea
                      id="brief"
                      name="brief"
                      rows={6}
                      required
                      placeholder="Tell us about your brand and what you're trying to build."
                      className="w-full bg-transparent border-b hairline focus:border-foreground outline-none py-4 text-base resize-none transition-colors"
                    />
                  </div>
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full text-sm font-medium transition-transform hover:scale-[1.02]"
                    >
                      Send brief
                      <span className="w-4 h-px bg-background" />
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-base transition-colors"
      />
    </div>
  );
}
