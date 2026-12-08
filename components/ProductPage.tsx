import Link from "next/link";
import { BUSINESS, ORDER_URL, productPages, type MenuItem } from "@/lib/menu";

type Booster = { name: string; price: string };
type Faq = { q: string; a: string };

type ProductPageProps = {
  path: string;
  heading: string;
  intro: string[];
  listHeading: string;
  items: MenuItem[];
  priceLine: string;
  factsLine?: string;
  boostersHeading?: string;
  boosters?: Booster[];
  extra?: React.ReactNode;
  faqs: Faq[];
};

export default function ProductPage({
  path,
  heading,
  intro,
  listHeading,
  items,
  priceLine,
  factsLine,
  boostersHeading,
  boosters,
  extra,
  faqs,
}: ProductPageProps) {
  const related = productPages.filter((p) => p.href !== path);

  return (
    <main id="main-content" className="menu-page-bg">
      <section className="py-16">
        <div className="container-max mx-auto px-6 text-center">
          <h1 className="font-lemon gradient-brand text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {heading}
          </h1>
          <div className="max-w-3xl mx-auto space-y-4">
            {intro.map((p, i) => (
              <p key={i} className="text-lg md:text-xl text-gray-700 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a
              href={ORDER_URL}
              data-attr={`${path.slice(1)}-order-cta`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green inline-flex items-center justify-center rounded-xl px-8 py-4 text-lg font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
            >
              Order Now
            </a>
            <Link
              href="/menu"
              className="btn-green-outline inline-flex items-center justify-center rounded-xl px-8 py-4 text-lg font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
            >
              See the Full Menu
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full border-t-2 border-gray-300"></div>

      <div className="container-max mx-auto px-6 pt-16 pb-4">
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4">{listHeading}</h2>
            {factsLine && <p className="text-gray-600 mb-2">{factsLine}</p>}
            <div className="pricing-badge">
              <span className="text-lg font-semibold">{priceLine}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item.name} className="menu-card relative">
                {item.popular && (
                  <div className="popular-badge">
                    <span className="text-xs font-bold">⭐ POPULAR</span>
                  </div>
                )}
                <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
                {item.description && <p className="text-gray-600 mt-1">{item.description}</p>}
                {item.calories && (
                  <span className="inline-block mt-2 bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {item.calories} calories
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {boosters && boosters.length > 0 && (
          <>
            <div className="menu-divider"></div>
            <section className="mb-16 max-w-3xl mx-auto">
              <h2 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-6 text-center">
                {boostersHeading}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {boosters.map((b) => (
                  <div key={b.name} className="booster-card">
                    <span className="font-semibold text-gray-800">{b.name}</span>
                    <span className="font-bold text-green-600">{b.price}</span>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {extra}

        <div className="menu-divider"></div>

        <section className="mb-16 max-w-3xl mx-auto">
          <h2 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-6 text-center">
            Visit Us in Lakewood
          </h2>
          <div className="contact-card text-center space-y-2">
            <p className="text-lg font-semibold text-gray-800">{BUSINESS.center}</p>
            <p className="text-gray-700">
              {BUSINESS.street}, {BUSINESS.cityLine}
            </p>
            <p className="text-gray-700">{BUSINESS.hoursWeekday}</p>
            <p className="text-gray-700">{BUSINESS.hoursWeekend}</p>
            <p className="text-lg font-semibold text-green-600">
              <a href={BUSINESS.phoneHref} className="hover:text-green-700">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </div>
        </section>

        <section className="mb-16 max-w-3xl mx-auto">
          <h2 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-6 text-center">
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
        </section>

        <section className="pb-16 text-center">
          <h2 className="font-semibold text-gray-800 text-xl mb-4">More from our menu</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="btn-green-outline inline-flex items-center justify-center rounded-xl px-5 py-2 text-base font-semibold"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
