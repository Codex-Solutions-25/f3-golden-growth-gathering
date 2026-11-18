import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/pillar-fitness.jpg";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/fitness")({
  head: () => ({ meta: [
    { title: "Fitness — F3" },
    { name: "description", content: "Train your body with discipline and build energy and habits that last. The Fitness pillar of F3." },
    { property: "og:title", content: "Fitness — F3" },
    { property: "og:description", content: "Your body carries your purpose. Discover the F3 Fitness pillar." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <PillarPage n="01" title="Fitness" tagline="Your body carries your purpose." img={img}
      intro="Strength isn't vanity — it's capacity. At F3 we train together, push each other, and build habits that give you the energy to show up for everything else in life."
      points={[
        { t: "Group workouts", d: "High-energy sessions that meet you at your level and push you past it." },
        { t: "Nutrition basics", d: "Simple, sustainable ways to fuel your body without fad diets." },
        { t: "Accountability", d: "Partners who check in, celebrate wins and keep you consistent." },
      ]}
      quote="Discipline is choosing what you want most over what you want now." />
  ),
});
