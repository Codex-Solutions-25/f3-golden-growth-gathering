import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const galleryImages = import.meta.glob("@/assets/Gallery/*.jpeg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const photos = Object.entries(galleryImages).map(([, src], index) => ({
  src,
  alt: `F3 gathering moment ${index + 1}`,
  wide: index % 9 === 0 || index % 11 === 0,
}));

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — F3 Moments" },
      {
        name: "description",
        content:
          "Photos from F3 gatherings — moments of growth in fitness, finance and faith.",
      },
      { property: "og:title", content: "Gallery — F3 Moments" },
      { property: "og:description", content: "See the energy of past F3 events." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [visibleCount, setVisibleCount] = useState(18);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((index) => index === null ? null : (index - 1 + photos.length) % photos.length);
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((index) => index === null ? null : (index + 1) % photos.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  const visiblePhotos = photos.slice(0, visibleCount);
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];

  const moveLightbox = (direction: number) => {
    setSelectedIndex((index) => {
      if (index === null) return null;
      return (index + direction + photos.length) % photos.length;
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <SiteHeader />
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-8 sm:px-6 md:py-14">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-primary sm:text-sm">The F3 Gallery</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            Moments that <span className="text-gold">changed lives</span>
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Faces, friendships and defining moments from the F3 experience.
          </p>
        </div>

        {photos.length > 0 ? (
          <div className="gallery-collage mt-8 grid grid-cols-2 gap-2 sm:mt-10 sm:gap-3 md:grid-cols-4 md:gap-4">
            {visiblePhotos.map((photo, index) => (
              <button
                type="button"
                key={`${photo.src}-${index}`}
                onClick={() => setSelectedIndex(index)}
                className={`gallery-item group relative overflow-hidden border border-border/70 bg-card text-left ${
                  index === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""
                } ${index === 7 ? "col-span-2 md:col-span-2" : ""}`}
                aria-label={`Open photo ${index + 1}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index < 6 ? "eager" : "lazy"}
                  className="h-full min-h-44 w-full object-cover transition duration-500 group-hover:scale-[1.04] sm:min-h-52 md:min-h-64"
                />
                <span className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
                <span className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/90 sm:bottom-4 sm:left-4">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-10 border border-border p-8 text-center text-muted-foreground">No gallery photos are available yet.</p>
        )}

        {visibleCount < photos.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => Math.min(count + 12, photos.length))}
              className="border border-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Show more photos
            </button>
          </div>
        )}
      </section>

      {selectedIndex !== null && selectedPhoto && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-background/95 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-border bg-card text-foreground"
            aria-label="Close photo viewer"
            onClick={() => setSelectedIndex(null)}
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-border bg-card/90 text-foreground sm:left-5"
            aria-label="Previous photo"
            onClick={(event) => { event.stopPropagation(); moveLightbox(-1); }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[88vh] max-w-5xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[88vh] max-w-full object-contain"
            />
          </div>

          <button
            type="button"
            className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-border bg-card/90 text-foreground sm:right-5"
            aria-label="Next photo"
            onClick={(event) => { event.stopPropagation(); moveLightbox(1); }}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {selectedIndex + 1} / {photos.length}
          </div>
        </div>
      )}

      <SiteFooter />
    </main>
  );
}
