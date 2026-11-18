import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Lock, Play } from "lucide-react";
import { useEffect } from "react";
import logo from "@/assets/f3-logo.png.asset.json";
import fitnessImg from "@/assets/pillar-fitness.jpg";
import financeImg from "@/assets/pillar-finance.jpg";
import faithImg from "@/assets/pillar-faith.jpg";
import crowdImg from "@/assets/event-crowd.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "F3 — Fitness, Finance, Faith | Transform Every Area of Life" },
      { name: "description", content: "F3 is a recurring gathering helping people grow in fitness, finance and faith — and transform every other part of their lives." },
      { property: "og:title", content: "F3 — Fitness, Finance, Faith" },
      { property: "og:description", content: "Strengthen your body, build your wealth, deepen your faith. Join the next F3 event." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  { to: "/fitness" as const, n: "01", img: fitnessImg, t: "Fitness", d: "Your body carries your purpose. Train with discipline, build energy and habits that last far beyond the event." },
  { to: "/finance" as const, n: "02", img: financeImg, t: "Finance", d: "Learn to earn, save, invest and give wisely. Break cycles and build a legacy for the people you love." },
  { to: "/faith" as const, n: "03", img: faithImg, t: "Faith", d: "Anchor your life in something greater. Find clarity, peace and the courage to walk boldly in your calling." },
];

const steps = [
  { t: "Show up", d: "Gather with people who refuse to settle." },
  { t: "Get equipped", d: "Practical sessions from coaches, mentors and leaders." },
  { t: "Commit", d: "Leave with clear goals and real accountability." },
  { t: "Return stronger", d: "Every edition builds on the last. Growth compounds." },
];

function Index() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="relative overflow-hidden">
      {/* Intro */}
      <div className="intro-overlay fixed inset-0 z-50 flex items-center justify-center bg-background">
        <img src={logo.url} alt="" className="intro-logo w-48 md:w-64" />
      </div>

      {/* Sparks */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="spark absolute bottom-0 h-1 w-1 rounded-full bg-primary"
            style={{ left: `${(i * 37) % 100}%`, animationDuration: `${8 + (i % 7) * 2}s`, animationDelay: `${(i % 9) * 1.1}s` }}
          />
        ))}
      </div>

      <SiteHeader />

      {/* Hero */}
      <section className="relative z-10 mx-auto grid min-h-[80svh] max-w-6xl items-center gap-12 px-6 py-12 md:py-0 md:grid-cols-2">
        <div className="relative">
          <div aria-hidden className="absolute -inset-x-6 -top-24 bottom-0 -z-10 md:hidden">
            <img src={crowdImg} alt="" className="h-full w-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          </div>
          <p className="rise text-xs uppercase tracking-[0.3em] sm:text-sm sm:tracking-[0.4em] text-primary" style={{ animationDelay: "2.3s" }}>A recurring movement</p>
          <h1 className="rise mt-6 text-[2.75rem] font-black leading-tight sm:text-6xl md:text-7xl" style={{ animationDelay: "2.45s" }}>
            Fitness.<br />Finance.<br /><span className="text-gold shimmer">Faith.</span>
          </h1>
          <p className="rise mt-6 max-w-md text-lg text-muted-foreground" style={{ animationDelay: "2.6s" }}>
            Three foundations. One transformed life. When you strengthen your body, your wealth and your spirit, everything else rises with them.
          </p>
          <div className="rise mt-8 flex gap-2 md:hidden" style={{ animationDelay: "2.7s" }}>
            {["Body", "Wealth", "Spirit"].map((w) => (
              <span key={w} className="border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-primary">{w}</span>
            ))}
          </div>
          <div className="rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "2.75s" }}>
            <a href="#join" className="bg-gold glow-gold px-6 py-4 text-xs font-semibold sm:px-8 sm:text-sm uppercase tracking-[0.2em] text-primary-foreground transition hover:scale-105">Reserve your spot</a>
            <a href="#pillars" className="border border-border px-6 py-4 text-xs sm:px-8 sm:text-sm uppercase tracking-[0.2em] transition hover:border-primary hover:text-primary">Discover more</a>
          </div>
        </div>
        <div className="relative hidden justify-center md:flex">
          <div className="absolute inset-10 rounded-full bg-primary/20 blur-3xl" />
          <img src={logo.url} alt="F3 gold lightning logo" className="float relative w-full max-w-md drop-shadow-2xl" />
        </div>
      </section>

      {/* Pillars */}
      <section id="pillars" className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-28">
        <div className="reveal text-center">
          <p className="text-xs uppercase tracking-[0.3em] sm:text-sm sm:tracking-[0.4em] text-primary">The three pillars</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">Built on what matters most</h2>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Link to={p.to} key={p.t} className="reveal group relative block overflow-hidden border border-border bg-card" style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="relative aspect-[4/3] overflow-hidden md:aspect-[4/5]">
                <img src={p.img} alt={p.t} loading="lazy" width={896} height={1152} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <span className="text-gold absolute left-4 top-4 font-display text-4xl font-black md:left-6 md:top-6 md:text-5xl">{p.n}</span>
              </div>
              <div className="relative -mt-10 p-6 md:-mt-16 md:p-8">
                <h3 className="text-xl font-bold tracking-wide md:text-2xl">{p.t}</h3>
                <div className="bg-gold mt-3 h-px w-12 transition-all duration-500 group-hover:w-full md:mt-4" />
                <p className="mt-4 leading-relaxed text-muted-foreground md:mt-6">{p.d}</p>
                <span className="mt-5 inline-block text-xs uppercase tracking-[0.2em] text-primary">Explore {p.t} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="relative z-10 overflow-hidden border-y border-border py-16 md:py-40">
        <img src={crowdImg} alt="F3 crowd with hands raised" loading="lazy" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-background/75" />
        <blockquote className="reveal relative mx-auto max-w-4xl px-6 text-center">
          <p className="font-display text-2xl leading-snug sm:text-3xl md:text-5xl">
            “You don't rise to the level of your goals. You rise to the level of your <span className="text-gold">foundations</span>.”
          </p>
          <footer className="mt-8 text-xs uppercase tracking-[0.3em] sm:text-sm sm:tracking-[0.4em] text-muted-foreground">The F3 Promise</footer>
        </blockquote>
      </section>

      {/* Journey */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-28">
        <div className="reveal">
          <p className="text-xs uppercase tracking-[0.3em] sm:text-sm sm:tracking-[0.4em] text-primary">The journey</p>
          <h2 className="mt-4 max-w-xl text-3xl font-bold sm:text-4xl md:text-5xl">Not a one-time event. A lifelong upgrade.</h2>
        </div>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="reveal border-t border-primary pt-6" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="text-sm text-primary">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{s.t}</h3>
              <p className="mt-3 text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Video */}
      <section id="watch" className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-6 md:py-28">
        <div className="reveal text-center">
          <p className="text-xs uppercase tracking-[0.3em] sm:text-sm sm:tracking-[0.4em] text-primary">Exclusive video</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">Watch the F3 experience</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">Unlock the full session for just $1 and bring the F3 energy home.</p>
        </div>
        <div className="reveal relative mt-10 aspect-video overflow-hidden border border-primary glow-gold">
          <img src={crowdImg} alt="" className="absolute inset-0 h-full w-full object-cover blur-sm" />
          <div className="absolute inset-0 bg-background/70" />
          <div className="relative flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
            <span className="bg-gold flex h-16 w-16 items-center justify-center rounded-full text-primary-foreground sm:h-20 sm:w-20"><Play className="ml-1 h-8 w-8" /></span>
            <button type="button" disabled className="flex items-center gap-2 border border-primary px-6 py-3 text-xs uppercase tracking-[0.2em] text-primary sm:text-sm">
              <Lock className="h-4 w-4" /> Unlock for $1 — coming soon
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="join" className="relative z-10 px-5 pb-14 sm:px-6 md:pb-28">
        <div className="reveal glow-gold mx-auto max-w-4xl border border-primary bg-card p-8 text-center sm:p-12 md:p-20">
          <h2 className="text-3xl font-black sm:text-4xl md:text-6xl">Your next chapter <span className="text-gold">starts here</span></h2>
          <p className="mx-auto mt-6 max-w-lg text-muted-foreground">Be part of the next F3 gathering. Come as you are — leave stronger in body, wealth and spirit.</p>
          <a href="mailto:hello@f3event.com" className="bg-gold mt-10 inline-block px-8 py-4 text-xs sm:px-10 sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground transition hover:scale-105">
            Get event updates
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
