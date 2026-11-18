import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/pillar-finance.jpg";
import { PillarPage } from "@/components/PillarPage";

export const Route = createFileRoute("/finance")({
  head: () => ({ meta: [
    { title: "Finance — F3" },
    { name: "description", content: "Learn to earn, save, invest and give wisely. The Finance pillar of F3." },
    { property: "og:title", content: "Finance — F3" },
    { property: "og:description", content: "Break cycles and build a legacy. Discover the F3 Finance pillar." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <PillarPage n="02" title="Finance" tagline="Build wealth that outlives you." img={img}
      intro="Money is a tool for freedom and generosity. F3 equips you with practical skills to take control of your finances and build a legacy for the people you love."
      points={[
        { t: "Budgeting & saving", d: "Know where every dollar goes and make it work for you." },
        { t: "Investing", d: "Understand how to grow wealth steadily and wisely." },
        { t: "Generosity", d: "Learn the power of giving and stewarding resources well." },
      ]}
      quote="It's not about how much you make, but how wisely you manage what you have." />
  ),
});
