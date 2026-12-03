import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

const nav = [
	{ to: "/fitness", label: "Fitness" },
	{ to: "/finance", label: "Finance" },
	{ to: "/faith", label: "Faith" },
	{ to: "/gallery", label: "Gallery" },
	{ to: "/book", label: "The Book" },
] as const;

export function SiteHeader() {
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		if (!menuOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [menuOpen]);

	return (
		<header className="sticky top-0 z-40 border-b border-transparent bg-background/88 backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 md:h-20">
				<Link to="/" aria-label="F3 home" onClick={() => setMenuOpen(false)}>
					<img src={logo} alt="F3 logo" className="h-9 w-auto object-contain md:h-11" />
				</Link>

				<nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Primary navigation">
					{nav.map((n) => (
						<Link
							key={n.to}
							to={n.to}
							className="py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground transition hover:text-primary"
							activeProps={{ className: "text-primary" }}
						>
							{n.label}
						</Link>
					))}
				</nav>

				<button
					type="button"
					className="flex h-10 w-10 items-center justify-center border border-border text-foreground md:hidden"
					aria-label={menuOpen ? "Close menu" : "Open menu"}
					aria-expanded={menuOpen}
					onClick={() => setMenuOpen((open) => !open)}
				>
					{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
				</button>
			</div>

			{menuOpen && (
				<nav
					className="absolute left-0 right-0 top-full border-b border-border bg-card px-5 pb-5 shadow-2xl md:hidden"
					aria-label="Mobile navigation"
				>
					<div className="mx-auto grid max-w-6xl gap-1">
						{nav.map((n) => (
							<Link
								key={n.to}
								to={n.to}
								className="border-b border-border py-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground last:border-b-0"
								activeProps={{ className: "text-primary" }}
								onClick={() => setMenuOpen(false)}
							>
								{n.label}
							</Link>
						))}
					</div>
				</nav>
			)}
		</header>
	);
}

export function SiteFooter() {
	return (
		<footer className="relative z-10 border-t border-border px-5 py-10 text-center text-sm text-muted-foreground">
			© {new Date().getFullYear()} F3 · Fitness · Finance · Faith
		</footer>
	);
}
