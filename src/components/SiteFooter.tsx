import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t hairline">
      <section className="py-32 border-b hairline">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-6xl md:text-7xl mb-10 italic font-medium leading-none text-balance">
            Begin the Orbit
          </h2>
          <p className="text-muted-foreground mb-12 max-w-[40ch] mx-auto text-pretty">
            Available for select creative partnerships. Elevate your brand
            narrative to a cinematic standard.
          </p>
          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-4 bg-foreground text-background px-10 py-5 rounded-full text-sm font-medium transition-transform hover:scale-[1.02]"
          >
            Start a conversation
            <span className="bg-background/20 rounded-full p-1 grid place-items-center">
              <span className="w-2 h-px bg-background block" />
            </span>
          </Link>
        </div>
      </section>

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm font-medium">
            Orbit Technologies &copy; {new Date().getFullYear()}
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">Behance</a>
            <a href="#" className="text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
          </div>
          <div className="text-[11px] text-muted-foreground uppercase tracking-widest">
            Designed for excellence
          </div>
        </div>
      </div>
    </footer>
  );
}
