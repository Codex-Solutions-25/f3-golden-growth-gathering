import { createFileRoute } from "@tanstack/react-router";
import crowd from "@/assets/event-crowd.jpg";
import fit from "@/assets/pillar-fitness.jpg";
import fin from "@/assets/pillar-finance.jpg";
import fai from "@/assets/pillar-faith.jpg";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const photos = [
  { src: crowd, alt: "F3 crowd", wide: true },
  { src: fit, alt: "Fitness session" },
  { src: fin, alt: "Finance session" },
  { src: fai, alt: "Faith moment" },
  { src: crowd, alt: "F3 gathering" , wide: true },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery — F3 Moments" },
    { name: "description", content: "Photos from F3 gatherings — moments of growth in fitness, finance and faith." },
    { property: "og:title", content: "Gallery — F3 Moments" },
    { property: "og:description", content: "See the energy of past F3 events." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Gallery,
});

function Gallery() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <SiteHeader />
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-16">
        <p className="text-xs uppercase tracking-[0.3em] text-primary sm:text-sm">Gallery</p>
        <h1 className="mt-4 text-4xl font-black sm:text-5xl md:text-6xl">Moments that <span className="text-gold">changed lives</span></h1>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {photos.map((p, i) => (
            <div key={i} className={`group overflow-hidden border border-border ${p.wide ? "col-span-2" : ""}`}>
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
