import { Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "./SiteChrome";

type Props = {
  n: string; title: string; tagline: string; intro: string; img: string;
  points: { t: string; d: string }[];
  quote: string;
};

export function PillarPage({ n, title, tagline, intro, img, points, quote }: Props) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <SiteHeader />
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 sm:px-6 md:grid-cols-2 md:gap-10 md:py-20">
        <div className="rise">
          <p className="text-xs uppercase tracking-[0.3em] text-primary sm:text-sm">Pillar {n}</p>
          <h1 className="mt-4 text-5xl font-black sm:text-6xl md:text-7xl"><span className="text-gold">{title}</span></h1>
          <p className="mt-4 font-display text-xl sm:text-2xl">{tagline}</p>
          <p className="mt-6 max-w-md text-muted-foreground">{intro}</p>
        </div>
        <div className="rise relative aspect-4/3 overflow-hidden border border-border md:aspect-4/5" style={{ animationDelay: ".15s" }}>
          <img src={img} alt={title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-background/70 to-transparent" />
        </div>
      </section>
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">What you'll build</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {points.map((p, i) => (
            <div key={p.t} className="border border-border bg-card p-6">
              <span className="text-gold font-display text-3xl font-black">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-bold">{p.t}</h3>
              <p className="mt-3 text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="relative z-10 border-y border-border px-6 py-16 text-center md:py-24">
        <p className="mx-auto max-w-3xl font-display text-2xl sm:text-3xl md:text-4xl">“{quote}”</p>
        <Link to="/" hash="join" className="bg-gold mt-10 inline-block px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition hover:scale-105 sm:text-sm">
          Join the next F3
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
