// Menu and business facts shared by /menu, the homepage and the product pages.
// Everything here comes from what the site already listed on /menu, the footer and /contact.

export const ORDER_URL =
  "https://zingmyorder.com/restaurants/nutrition-kingdom-1535-s-kipling-pkwy-unit-g-lakewood-co-80232-usa";

export const BUSINESS = {
  name: "Nutrition Kingdom",
  phoneDisplay: "(303) 862-9470",
  phoneHref: "tel:+13038629470",
  street: "1535 S Kipling Pkwy Unit G",
  cityLine: "Lakewood, CO 80232",
  center: "Lakewood Square Shopping Center",
  hoursWeekday: "Monday - Friday: 8:00 AM - 4:00 PM",
  hoursWeekend: "Saturday - Sunday: 9:00 AM - 2:00 PM",
};

export type MenuItem = { name: string; popular?: boolean; description?: string; calories?: string };

export const shakes: MenuItem[] = [
  { name: "Triple Berry" },
  { name: "PB & Greens" },
  { name: "Green Monster", popular: true },
  { name: "Strawberry Cheesecake" },
  { name: "Peanut Butter Brownie Battered Cheesecake", popular: true },
  { name: "Oreo Salted Caramel" },
  { name: "Mango Dragon Fruit" },
  { name: "Captain Crunch" },
  { name: "Orange Mango Passion" },
  { name: "Mint Mocha" },
];

export const shakePrices = "$8.50 Kids • $10.50 Regular • $12.50 Large • $14.50 Giant";

export const teas: MenuItem[] = [
  { name: "Captain America", popular: true },
  { name: "Dragonfruit" },
  { name: "Strawberry Açaí" },
  { name: "Colorado Sunrise", popular: true },
  { name: "Cucumber Lime" },
  { name: "Mexican Lollipop" },
  { name: "Arnold Palmer" },
  { name: "Peach Passion" },
  { name: "Black Pearl" },
  { name: "Cucumber Watermelon", popular: true },
];

export const teaPrice = "$10.50 Regular";

export const acaiBowls: MenuItem[] = [
  { name: "The OG", calories: "310", description: "Triple Berry Madness", popular: true },
  { name: "Chunky Monkey", calories: "395", description: "Chocolate PB Banana" },
  { name: "The Aztec", calories: "325", description: "Mango Dragonfruit" },
];

export const acaiFacts = "24g protein • 300-400 calories • 21 vitamins & minerals";
export const acaiPrice = "$16 Each";

export const waffleFlavors: MenuItem[] = [
  { name: "Banana Caramel" },
  { name: "Blueberry Vanilla", popular: true },
  { name: "Red Velvet Strawberry" },
  { name: "PB Chocolate Crunch" },
];

export const waffleFacts = "35g protein • All toppings included";
export const wafflePrice = "2 Waffle Order - $19";

export const shakeBoosters = [
  { name: "Fat Burner", price: "$6" },
  { name: "Collagen", price: "$4" },
  { name: "Probiotics", price: "$3" },
  { name: "Active Fiber", price: "$3" },
  { name: "Nitric Oxide", price: "$6" },
  { name: "Immunity", price: "$3.50" },
];

export const teaBoosters = [
  { name: "Immunity", price: "$3.50" },
  { name: "BCAAs", price: "$3.50" },
  { name: "Nitric Oxide", price: "$6" },
  { name: "Protein", price: "$4" },
  { name: "Collagen", price: "$4" },
  { name: "Xtra Energy & Focus", price: "$2.50" },
  { name: "Fat Release", price: "$3" },
  { name: "CR7 Hydration Shot", price: "$3.50" },
];

export const productPages = [
  { href: "/protein-shakes", label: "Protein Shakes" },
  { href: "/loaded-teas", label: "Loaded Teas" },
  { href: "/acai-bowls", label: "Açaí Bowls" },
  { href: "/protein-waffles", label: "Protein Waffles" },
];
