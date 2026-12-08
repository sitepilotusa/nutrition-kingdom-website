import Image from "next/image";
import Link from "next/link";
import {
  shakes,
  shakePrices,
  teas,
  teaPrice,
  acaiBowls,
  acaiFacts,
  acaiPrice,
  waffleFlavors,
  waffleFacts,
  wafflePrice,
  shakeBoosters,
  teaBoosters,
  holidayShakes,
  holidayShakeSizes,
  holidayShakeNote,
  holidayProteinBalls,
  holidayProteinBallsNote,
  immunityTeas,
  immunityTeasNote,
  holidayTeas,
  holidayTeasNote,
  holidayBoosters,
  holidayWaffle,
} from "@/lib/menu";

function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <p className="text-center mt-6">
      <Link href={href} className="text-green-700 font-semibold underline underline-offset-4 hover:text-green-800">
        {label}
      </Link>
    </p>
  );
}

export default function MenuPage() {
  return (
    <main id="main-content" className="menu-page-bg">
      {/* Hero Section */}
      <section className="py-16">
        <div className="container-max mx-auto px-6 text-center">
          <h1 className="font-lemon gradient-brand text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Menu
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Fresh protein shakes, energizing mega teas, nutritious açaí bowls, and healthy treats 
            crafted with the finest ingredients to fuel your day.
          </p>
        </div>
      </section>

      <div className="w-full border-t-2 border-gray-300"></div>

      <div className="container-max mx-auto px-6 pb-0 pt-16">
        {/* Top 10 Shakes */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4">
              Top 10 Protein Shakes
            </h2>
            <div className="pricing-badge">
              <span className="text-lg font-semibold">{shakePrices}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {shakes.map(({ name: shake, popular }, index) => (
              <div key={index} className="menu-card relative">
                {popular && (
                  <div className="popular-badge">
                    <span className="text-xs font-bold">⭐ POPULAR</span>
                  </div>
                )}
                <h3 className="font-semibold text-gray-800 text-lg">{shake}</h3>
              </div>
            ))}
          </div>
          
          <MoreLink href="/protein-shakes" label="More about our protein shakes" />
          <div className="text-center mt-8">
            <a
              href="#shake-boosters"
              className="btn-green-outline inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
            >
              View Shake Boosters
            </a>
          </div>
        </section>

        <div className="menu-divider"></div>

        {/* Top 10 Mega Teas */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4">
              Top 10 Mega Teas
            </h2>
            <p className="text-gray-600 mb-4">Our loaded teas, also called energy teas</p>
            <div className="pricing-badge">
              <span className="text-lg font-semibold">{teaPrice}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {teas.map(({ name: tea, popular }, index) => (
              <div key={index} className="menu-card relative">
                {popular && (
                  <div className="popular-badge">
                    <span className="text-xs font-bold">⭐ POPULAR</span>
                  </div>
                )}
                <h3 className="font-semibold text-gray-800 text-lg">{tea}</h3>
              </div>
            ))}
          </div>
          
          <MoreLink href="/loaded-teas" label="More about our loaded teas" />
          <div className="text-center mt-8">
            <a
              href="#tea-boosters"
              className="btn-green-outline inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
            >
              View Tea Boosters
            </a>
          </div>
        </section>

        <div className="menu-divider"></div>

        {/* Seasonal Menu */}
        <section className="mb-16" id="winter-holiday-menu">
          <div className="text-center mb-8">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4">
              Winter and Holiday Menu
            </h2>
            <p className="text-gray-600">
              Limited-time holiday shakes, immunity teas, holiday specialty teas, protein balls and
              Chocolate Gingerbread Cookie Protein Waffles.
            </p>
          </div>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/10 mb-12">
            <Image
              src="/images/winter-holiday-menu.webp"
              alt="Nutrition Kingdom winter and holiday menu with holiday shakes, protein balls, immunity teas, holiday specialty teas, boosters and chocolate gingerbread cookie protein waffles"
              width={1024}
              height={1536}
              className="h-auto w-full"
              sizes="(min-width: 1024px) 896px, calc(100vw - 3rem)"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h3 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-2 text-center">
                Holiday Shakes
              </h3>
              <p className="text-gray-600 text-center mb-2">{holidayShakeNote}</p>
              <div className="text-center mb-4">
                <div className="pricing-badge">
                  <span className="text-base font-semibold">{holidayShakeSizes}</span>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {holidayShakes.map((item) => (
                  <li key={item.name} className="menu-card font-semibold text-gray-800">
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-2 text-center">
                Holiday Specialty Teas
              </h3>
              <div className="text-center mb-4">
                <div className="pricing-badge">
                  <span className="text-base font-semibold">{holidayTeasNote}</span>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {holidayTeas.map((item) => (
                  <li key={item.name} className="menu-card">
                    <span className="block font-semibold text-gray-800">{item.name}</span>
                    <span className="block text-gray-600 text-sm">{item.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-2 text-center">
                Immunity Teas
              </h3>
              <p className="text-gray-600 text-center mb-4">{immunityTeasNote}</p>
              <div className="grid grid-cols-1 gap-3">
                {immunityTeas.map((t) => (
                  <div key={t.name} className="booster-card">
                    <span className="font-semibold text-gray-800">{t.name}</span>
                    <span className="font-bold text-green-600">{t.price}</span>
                  </div>
                ))}
              </div>

              <h3 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mt-10 mb-2 text-center">
                Holiday Protein Balls
              </h3>
              <p className="text-gray-600 text-center mb-4">{holidayProteinBallsNote}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {holidayProteinBalls.map((item) => (
                  <li key={item.name} className="menu-card font-semibold text-gray-800">
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-2 text-center">
                {holidayWaffle.name}
              </h3>
              <div className="text-center mb-2">
                <div className="pricing-badge">
                  <span className="text-base font-semibold">{holidayWaffle.note}</span>
                </div>
              </div>
              <p className="text-gray-700 text-center mb-10">{holidayWaffle.description}</p>

              <h3 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-4 text-center">
                Holiday Boosters
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {holidayBoosters.map((b) => (
                  <div key={b.name} className="booster-card">
                    <span className="font-semibold text-gray-800">{b.name}</span>
                    <span className="font-bold text-green-600">{b.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="menu-divider"></div>

        {/* Açaí Bowls */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4">
              Açaí Bowls
            </h2>
            <p className="text-gray-600 mb-2">{acaiFacts}</p>
            <div className="pricing-badge">
              <span className="text-lg font-semibold">{acaiPrice}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {acaiBowls.map((bowl, index) => (
              <div key={index} className="menu-card-large relative">
                {bowl.popular && (
                  <div className="popular-badge">
                    <span className="text-xs font-bold">⭐ POPULAR</span>
                  </div>
                )}
                <h3 className="font-bold text-xl text-gray-800 mb-2">{bowl.name}</h3>
                <p className="text-gray-600 mb-2">{bowl.description}</p>
                <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {bowl.calories} calories
                </span>
              </div>
            ))}
          </div>
          
          <MoreLink href="/acai-bowls" label="More about our açaí bowls" />
          <div className="text-center mt-8">
            <a
              href="#combo-deal"
              className="btn-combo inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
            >
              🎉 Make it a Combo & Save $2!
            </a>
          </div>
        </section>

        <div className="menu-divider"></div>

        {/* Protein Waffles */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4">
              Protein Waffles
            </h2>
            <p className="text-gray-600 mb-4">{waffleFacts}</p>
            <div className="pricing-badge">
              <span className="text-lg font-semibold">{wafflePrice}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {waffleFlavors.map(({ name: flavor, popular }, index) => (
              <div key={index} className="menu-card relative">
                {popular && (
                  <div className="popular-badge">
                    <span className="text-xs font-bold">⭐ POPULAR</span>
                  </div>
                )}
                <h3 className="font-semibold text-gray-800 text-lg">{flavor}</h3>
              </div>
            ))}
          </div>
          <MoreLink href="/protein-waffles" label="More about our protein waffles" />
        </section>

        <div className="menu-divider"></div>

        {/* Protein Balls */}
        <section className="mb-16">
          <div className="flex justify-center">
            <div className="menu-card-large max-w-md">
              <h2 className="font-lemon gradient-brand text-3xl md:text-4xl font-bold mb-4 text-center">
                Protein Balls
              </h2>
              <div className="text-center mb-6">
                <div className="pricing-badge">
                  <span className="text-lg font-semibold">$4 for 3 balls</span>
                </div>
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-3 text-center">Fresh Made Daily</h3>
              <p className="text-gray-600 mb-4 text-center">Delicious protein-packed energy balls made with premium ingredients</p>
              <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white rounded-lg py-3 px-2 border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">12g</div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide">Protein</div>
                  </div>
                  <div className="bg-white rounded-lg py-3 px-2 border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">116</div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide">Calories</div>
                  </div>
                  <div className="bg-white rounded-lg py-3 px-2 border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">10.5g</div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide">Carbs</div>
                  </div>
                  <div className="bg-white rounded-lg py-3 px-2 border border-green-200">
                    <div className="text-2xl font-bold text-green-600 mb-1">5g</div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide">Fat</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="menu-divider"></div>

        {/* Boosters Section */}
        <div id="combo-deal" className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-0 pb-20">
          {/* Shake Boosters */}
          <section id="shake-boosters">
            <h2 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-6 text-center">
              Shake Boosters
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {shakeBoosters.map((booster, index) => (
                <div key={index} className="booster-card">
                  <span className="font-semibold text-gray-800">{booster.name}</span>
                  <span className="font-bold text-green-600">{booster.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Tea Boosters */}
          <section id="tea-boosters">
            <h2 className="font-lemon gradient-brand text-2xl md:text-3xl font-bold mb-6 text-center">
              Tea Boosters
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {teaBoosters.map((booster, index) => (
                <div key={index} className="booster-card">
                  <span className="font-semibold text-gray-800">{booster.name}</span>
                  <span className="font-bold text-green-600">{booster.price}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
