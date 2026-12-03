import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import bookCover from "@/assets/book-cover.jpeg";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const BOOK_PRODUCT = {
  title: "The Contract With Myself",
  subtitle: "How to Build Discipline, Identity Towards Lasting Legacies",
  author: "Nathan Mundava",
  price: 10,
  currency: "USD",
  checkoutId: "contract-with-myself",
} as const;

const formatPrice = (price: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price);

const benefits = [
  "Build a practical discipline system that survives your busiest weeks",
  "Move from short-term motivation to a clear, repeatable identity",
  "Create personal standards and commitments that turn intention into action",
  "Design habits that serve your family, community and lasting legacy",
];

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "The Contract With Myself — Nathan Mundava" },
      { name: "description", content: "Build discipline, shape your identity and create a legacy that lasts with The Contract With Myself by Nathan Mundava." },
      { property: "og:title", content: "The Contract With Myself — Nathan Mundava" },
      { property: "og:description", content: "A practical guide to discipline, identity and lasting legacies." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const handleCheckout = () => {
    // Checkout gateway integration point: replace this handler with createCheckoutSession(BOOK_PRODUCT.checkoutId).
    setCheckoutMessage("Checkout is ready to connect. Secure payment will be available here soon.");
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <SiteHeader />

      <section className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-6 md:grid md:min-h-[78svh] md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:py-16">
        <div className="reveal in mx-auto w-full max-w-md md:max-w-lg">
          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />
            <img
              src={bookCover}
              alt="Cover of The Contract With Myself by Nathan Mundava"
              className="relative mx-auto aspect-4/5 w-full object-cover shadow-2xl border border-primary/30"
            />
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <p className="text-xs uppercase tracking-[0.35em] text-primary sm:text-sm">A book by {BOOK_PRODUCT.author}</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            The Contract <span className="text-gold">With Myself</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground sm:text-xl">
            {BOOK_PRODUCT.subtitle}
          </p>

          <div className="mt-8 flex items-end gap-4 border-y border-border py-6">
            <span className="text-gold text-4xl font-black">{formatPrice(BOOK_PRODUCT.price, BOOK_PRODUCT.currency)}</span>
            <span className="pb-1 text-sm uppercase tracking-[0.18em] text-muted-foreground">Paperback</span>
          </div>

          <ul className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/50 text-primary">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleCheckout}
            data-product-id={BOOK_PRODUCT.checkoutId}
            className="bg-gold glow-gold mt-9 w-full px-8 py-5 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground transition hover:scale-[1.02] sm:w-auto"
          >
            Get the book
          </button>

          {checkoutMessage && (
            <p role="status" className="mt-4 max-w-md text-sm text-muted-foreground">
              {checkoutMessage}
            </p>
          )}

          <p className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" /> Secure checkout ready for gateway integration
          </p>
        </div>
      </section>

      <section className="relative z-10 border-t border-border px-5 py-14 sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">The promise</p>
          <h2 className="mt-5 text-3xl font-bold sm:text-4xl md:text-5xl">
            Stop negotiating with the person you intend to become.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Your life changes when your private commitments become stronger than your excuses. This book provides the framework to make that shift deliberate, measurable and lasting.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
