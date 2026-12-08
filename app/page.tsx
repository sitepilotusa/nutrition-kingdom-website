import Image from "next/image";
import Link from "next/link";
import LazyGoogleMap from "@/components/LazyGoogleMap";
import { BUSINESS, ORDER_URL } from "@/lib/menu";

export const metadata = {
  title: "Smoothies & Protein Shakes in Lakewood, CO",
  description:
    "Searching for a protein shake near me in Lakewood, CO? Nutrition Kingdom makes protein shakes, loaded teas, açaí bowls and protein waffles. Order online.",
};

const faqs = [
  {
    q: "What is a Mega Tea?",
    a: "Mega Teas are our loaded teas, sometimes called energy teas. Pick from ten flavors for $10.50 and add boosters like Xtra Energy & Focus, BCAAs or a CR7 Hydration Shot.",
  },
  {
    q: "Do you have açaí bowls?",
    a: "Yes. The OG, Chunky Monkey and The Aztec are $16 each, with 24g of protein and 300 to 400 calories per bowl.",
  },
  {
    q: "Where are you in Lakewood?",
    a: "1535 S Kipling Pkwy Unit G, Lakewood, CO 80232, in Lakewood Square Shopping Center.",
  },
  {
    q: "What are your hours?",
    a: "Monday through Friday 8:00 AM to 4:00 PM, and Saturday and Sunday 9:00 AM to 2:00 PM.",
  },
  {
    q: "Can I order ahead?",
    a: "Yes. Tap Order Now to order online, or call us at (303) 862-9470.",
  },
];

export default function Home() {
  return (
    <main id="main-content" className="font-sans">
      <section className="hero-section">
        <div className="container-max mx-auto px-6 pt-7 pb-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="space-y-8">
            <div className="space-y-4 text-center md:text-left">
              <div className="space-y-4 my-8">
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="word-highlight happy">
                    <span className="font-lemon gradient-happy text-4xl md:text-5xl font-bold">
                      Happy
                    </span>
                  </div>
                  
                  <div className="word-highlight healthy">
                    <span className="font-lemon gradient-healthy text-4xl md:text-5xl font-bold">
                      Healthy
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-center md:justify-start">
                  <div className="word-highlight community">
                    <span className="font-lemon gradient-community text-4xl md:text-5xl font-bold">
                      Community
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <h1 className="text-xl md:text-2xl text-gray-700 leading-relaxed font-semibold">
                Smoothies, Protein Shakes, Loaded Teas &amp; Açaí Bowls in Lakewood, CO
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/menu"
                data-attr="hero-menu-cta"
                className="btn-green inline-flex items-center justify-center rounded-xl px-8 py-4 text-lg font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
              >
                Explore Our Menu
              </Link>
              <a
                href={ORDER_URL}
                data-attr="hero-order-cta"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green-outline inline-flex items-center justify-center rounded-xl px-8 py-4 text-lg font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
              >
                Order Now
              </a>
            </div>
          </div>
          
          <div className="relative aspect-square md:aspect-[4/4.2] w-full">
            <Image
              src="/images/protein-shakes-lakewood.webp"
              alt="Delicious protein shakes and healthy smoothies at Nutrition Kingdom Lakewood, Colorado"
              fill
              className="object-cover object-top rounded-2xl shadow-2xl"
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 520px, (min-width: 768px) 44vw, 92vw"
              priority
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10"></div>
          </div>
        </div>
      </section>

      {/* What We Serve */}
      <section className="py-16 bg-white" id="what-we-serve">
        <div className="container-max mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold">
              What We Serve
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nutrition Kingdom is Lakewood&apos;s home for protein shakes, energy teas, waffles and
              açaí bowls. You&apos;ll find us in Lakewood Square Shopping Center on S Kipling Pkwy,
              making protein shakes and smoothies, Mega Teas (our loaded teas), açaí bowls, protein
              waffles and protein balls, with boosters you can add to any shake or tea.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Link href="/protein-shakes" className="menu-card-large block" data-attr="home-card-shakes">
              <h3 className="font-bold text-xl text-gray-800 mb-2">Protein Shakes</h3>
              <p className="text-gray-700">
                Ten favorite flavors, from Green Monster to Peanut Butter Brownie Battered
                Cheesecake, in Kids, Regular, Large and Giant sizes starting at $8.50.
              </p>
            </Link>
            <Link href="/loaded-teas" className="menu-card-large block" data-attr="home-card-teas">
              <h3 className="font-bold text-xl text-gray-800 mb-2">Mega Teas (Loaded Teas)</h3>
              <p className="text-gray-700">
                Our loaded teas, also called energy teas. Ten flavors like Captain America, Colorado
                Sunrise and Cucumber Watermelon for $10.50, with boosters like Xtra Energy &amp; Focus.
              </p>
            </Link>
            <Link href="/acai-bowls" className="menu-card-large block" data-attr="home-card-acai">
              <h3 className="font-bold text-xl text-gray-800 mb-2">Açaí Bowls</h3>
              <p className="text-gray-700">
                The OG, Chunky Monkey and The Aztec, each with 24g of protein and 300 to 400
                calories, for $16.
              </p>
            </Link>
            <Link href="/protein-waffles" className="menu-card-large block" data-attr="home-card-waffles">
              <h3 className="font-bold text-xl text-gray-800 mb-2">Protein Waffles</h3>
              <p className="text-gray-700">
                Four flavors with 35g protein and all toppings included. A two-waffle order is $19,
                and protein balls are $4.50 for 3.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Come See Us Section */}
      <section className="py-16 bg-white">
        <div className="container-max mx-auto px-6 text-center">
          <h2 className="font-lemon gradient-brand text-4xl md:text-5xl font-bold mb-16">
            Come see us!
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <LazyGoogleMap
              src="https://maps.google.com/maps?q=Nutrition%20Kingdom,1535%20S%20Kipling%20Pkwy%20Unit%20G,%20Lakewood,%20CO%2080232&t=&z=15&ie=UTF8&iwloc=&output=embed"
              title="Nutrition Kingdom Location"
              className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-green-500"
            />
            
            <div className="mt-6 text-center">
              <p className="text-lg text-gray-700 font-semibold">
                1535 S Kipling Pkwy Unit G, Lakewood, CO 80232
              </p>
              <p className="text-gray-700 mt-2">
                In {BUSINESS.center}. Open Monday through Friday 8 AM to 4 PM, and Saturday and
                Sunday 9 AM to 2 PM. Call{" "}
                <a href={BUSINESS.phoneHref} className="text-green-600 font-semibold hover:text-green-700">
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                or{" "}
                <a
                  href={ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-semibold hover:text-green-700"
                >
                  order online
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container-max mx-auto px-6 max-w-3xl">
          <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-8 text-center">
            Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="contact-card">
                <h3 className="font-bold text-lg text-gray-800 mb-2">{f.q}</h3>
                <p className="text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
