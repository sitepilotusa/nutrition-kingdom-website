import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { acaiBowls, acaiFacts, acaiPrice } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Açaí Bowls in Lakewood, CO",
  description:
    "Açaí bowls in Lakewood, CO: The OG, Chunky Monkey and The Aztec, each with 24g of protein and 300 to 400 calories, $16 at Nutrition Kingdom.",
  alternates: { canonical: "/acai-bowls" },
  openGraph: { url: "/acai-bowls", title: "Açaí Bowls in Lakewood, CO | Nutrition Kingdom", images: ["/images/social-share-image.jpg"] },
};

export default function AcaiBowlsPage() {
  return (
    <ProductPage
      path="/acai-bowls"
      heading="Açaí Bowls in Lakewood, CO"
      intro={[
        "Want an açaí bowl near you in Lakewood? Nutrition Kingdom serves three açaí bowls at 1535 S Kipling Pkwy, in Lakewood Square Shopping Center.",
        "Each bowl has 24g of protein, 300 to 400 calories and 21 vitamins & minerals, and each one is $16.",
      ]}
      listHeading="Açaí Bowls"
      items={acaiBowls}
      priceLine={acaiPrice}
      factsLine={acaiFacts}
      faqs={[
        {
          q: "How much protein is in your açaí bowls?",
          a: "Each of our açaí bowls has 24g of protein. The OG is 310 calories, Chunky Monkey is 395 and The Aztec is 325.",
        },
        {
          q: "Which açaí bowl is most popular?",
          a: "The OG, our Triple Berry Madness bowl, is the most popular.",
        },
        {
          q: "How much is an açaí bowl?",
          a: "Every açaí bowl is $16.",
        },
        {
          q: "Can I order an açaí bowl ahead?",
          a: "Yes. Tap Order Now to order online, or call us at (983) 226-7010.",
        },
      ]}
    />
  );
}
