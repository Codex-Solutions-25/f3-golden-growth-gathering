import { Link } from "@tanstack/react-router";
import logo from "@/assets/f3-logo.png.asset.json";

const nav = [
  { to: "/fitness", label: "Fitness" },
  { to: "/finance", label: "Finance" },
  { to: "/faith", label: "Faith" },
  { to: "/gallery", label: "Gallery" },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
      <Link to="/"><img src={logo.url} alt="F3 logo" className="h-10" /></Link>
      <nav className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em] sm:gap-6 sm:text-sm">
        {nav.map((n) => (
          <Link key={n.to} to={n.to} className="text-muted-foreground transition hover:text-primary" activeProps={{ className: "text-primary" }}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border py-10 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} F3 · Fitness · Finance · Faith
    </footer>
  );
}
