import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { shakes, shakePrices, shakeBoosters } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Protein Shakes in Lakewood, CO",
  description:
    "Protein shakes made to order in Lakewood, CO. Ten flavors like Green Monster and Oreo Salted Caramel, Kids to Giant sizes from $8.50, plus boosters.",
  alternates: { canonical: "/protein-shakes" },
  openGraph: { url: "/protein-shakes", title: "Protein Shakes in Lakewood, CO | Nutrition Kingdom", images: ["/images/social-share-image.jpg"] },
};

export default function ProteinShakesPage() {
  return (
    <ProductPage
      path="/protein-shakes"
      heading="Protein Shakes in Lakewood, CO"
      intro={[
        "Looking for a protein shake near you in Lakewood? Nutrition Kingdom makes protein shakes to order at 1535 S Kipling Pkwy, in Lakewood Square Shopping Center.",
        "Pick one of our top 10 flavors, choose a size from Kids to Giant, and add a booster if you want one.",
      ]}
      listHeading="Top 10 Protein Shakes"
      items={shakes}
      priceLine={shakePrices}
      boostersHeading="Shake Boosters"
      boosters={shakeBoosters}
      faqs={[
        {
          q: "What sizes do your protein shakes come in?",
          a: "Kids for $8.50, Regular for $10.50, Large for $12.50 and Giant for $14.50.",
        },
        {
          q: "What are your most popular shakes?",
          a: "Green Monster and Peanut Butter Brownie Battered Cheesecake are the two most popular flavors on our menu.",
        },
        {
          q: "Can I add something to my shake?",
          a: "Yes. Shake boosters include Collagen, Probiotics, Active Fiber, Immunity, Nitric Oxide and Fat Burner, from $3 to $6.",
        },
        {
          q: "Can I order a shake ahead?",
          a: "Yes. Tap Order Now to order online, or call us at (303) 862-9470.",
        },
      ]}
    />
  );
}
