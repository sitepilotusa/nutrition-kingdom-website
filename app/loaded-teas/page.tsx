import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { teas, teaPrice, teaBoosters } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Loaded Teas in Lakewood, CO",
  description:
    "Mega Teas are Nutrition Kingdom's loaded teas (energy teas) in Lakewood, CO. Ten flavors like Captain America and Colorado Sunrise, $10.50, with boosters.",
  alternates: { canonical: "/loaded-teas" },
  openGraph: { url: "/loaded-teas", title: "Loaded Teas in Lakewood, CO | Nutrition Kingdom", images: ["/images/social-share-image.jpg"] },
};

export default function LoadedTeasPage() {
  return (
    <ProductPage
      path="/loaded-teas"
      heading="Loaded Teas in Lakewood, CO"
      intro={[
        "Our Mega Teas are Nutrition Kingdom's loaded teas, also called energy teas. We make them to order at our shop in Lakewood Square Shopping Center on S Kipling Pkwy.",
        "Every Mega Tea is $10.50 for a regular. Pick from ten flavors and add a tea booster if you like.",
      ]}
      listHeading="Top 10 Mega Teas"
      items={teas}
      priceLine={teaPrice}
      boostersHeading="Tea Boosters"
      boosters={teaBoosters}
      faqs={[
        {
          q: "Is a Mega Tea the same as a loaded tea?",
          a: "Yes. Mega Tea is our name for the loaded teas, or energy teas, we make in Lakewood.",
        },
        {
          q: "Which Mega Teas are most popular?",
          a: "Captain America, Colorado Sunrise and Cucumber Watermelon are the most popular flavors on our menu.",
        },
        {
          q: "What can I add to a Mega Tea?",
          a: "Tea boosters include Xtra Energy & Focus, BCAAs, Protein, Collagen, Immunity, Fat Release, Nitric Oxide and a CR7 Hydration Shot, from $2.50 to $6.",
        },
        {
          q: "Can I order a Mega Tea ahead?",
          a: "Yes. Tap Order Now to order online, or call us at (303) 862-9470.",
        },
      ]}
    />
  );
}
