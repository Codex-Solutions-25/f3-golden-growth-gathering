import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/pillar-faith.jpg";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/faith")({
  head: () => ({ meta: [
    { title: "Faith — F3" },
    { name: "description", content: "Anchor your life in something greater. The Faith pillar of F3." },
    { property: "og:title", content: "Faith — F3" },
    { property: "og:description", content: "Find clarity, peace and courage. Discover the F3 Faith pillar." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <PillarPage n="03" title="Faith" tagline="Anchor your life in something greater." img={img}
      intro="Faith gives direction to everything else. At F3 we make space to reflect, pray and grow spiritually — so you can walk boldly in your calling."
      points={[
        { t: "Worship & reflection", d: "Moments to pause, refocus and reconnect with God." },
        { t: "Purpose", d: "Discover your calling and the courage to pursue it." },
        { t: "Community", d: "Walk alongside people who will pray with you and for you." },
      ]}
      quote="Faith doesn't make things easy. It makes them possible." />
  ),
});
