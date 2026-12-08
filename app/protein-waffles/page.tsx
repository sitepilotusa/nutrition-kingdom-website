import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { waffleFlavors, waffleFacts, wafflePrice } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Protein Waffles in Lakewood, CO",
  description:
    "Protein waffles in Lakewood, CO with 35g protein and all toppings included. Four flavors like Blueberry Vanilla, $19 for a two-waffle order.",
  alternates: { canonical: "/protein-waffles" },
  openGraph: { url: "/protein-waffles", title: "Protein Waffles in Lakewood, CO | Nutrition Kingdom", images: ["/images/social-share-image.jpg"] },
};

const proteinBalls = (
  <>
    <div className="menu-divider"></div>
    <section className="mb-16 flex justify-center">
      <div className="menu-card-large max-w-md text-center">
        <h2 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-4">Protein Balls</h2>
        <div className="pricing-badge mb-4">
          <span className="text-lg font-semibold">$4.50 for 3 balls</span>
        </div>
        <p className="text-gray-700">
          Fresh made daily, with 12g protein, 114 calories, 10.5g carbs and 5g fat.
        </p>
      </div>
    </section>
  </>
);

export default function ProteinWafflesPage() {
  return (
    <ProductPage
      path="/protein-waffles"
      heading="Protein Waffles in Lakewood, CO"
      intro={[
        "Nutrition Kingdom makes protein waffles at our shop in Lakewood Square Shopping Center on S Kipling Pkwy.",
        "Our waffles have 35g protein with all toppings included. Pick from four flavors; a two-waffle order is $19.",
      ]}
      listHeading="Protein Waffles"
      items={waffleFlavors}
      priceLine={wafflePrice}
      factsLine={waffleFacts}
      extra={proteinBalls}
      faqs={[
        {
          q: "What protein waffle flavors do you have?",
          a: "Banana Caramel, Blueberry Vanilla, Red Velvet Strawberry and PB Chocolate Crunch. Blueberry Vanilla is the most popular.",
        },
        {
          q: "How much are the protein waffles?",
          a: "A two-waffle order is $19, with all toppings included.",
        },
        {
          q: "Can I order waffles ahead?",
          a: "Yes. Tap Order Now to order online, or call us at (983) 226-7010.",
        },
      ]}
    />
  );
}
