import Link from "next/link";
import { FoodPlate } from "@/components/food-plate";
import {
  MENU_CATEGORIES,
  TAX_NOTE,
  formatMenuPrice,
} from "@/lib/menu";
import { pageMetadata } from "@/lib/seo";
import { primaryButtonClass, secondaryButtonClass } from "@/lib/editorial";

export const metadata = pageMetadata({
  title: "Menu",
  description:
    "See the full Hot Knots Pretzels menu — savory and sweet extra large soft pretzels, plus extra dip. Prices before tax.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <section className="border-b border-[#212120]/20">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            Hand Tied. Real Butter.
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-[-0.015em] sm:text-6xl">
            The full pretzel menu
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#212120]/80">
            Extra large soft pretzels, served hot from the trailer. This is the
            same menu we bake on-site for catering. If you are feeding a group,
            start with catering options and pricing.
          </p>
          <p className="mt-3 text-sm text-[#212120]/70">{TAX_NOTE}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/catering" className={primaryButtonClass}>
              Request Catering
            </Link>
            <Link href="/find-the-trailer" className={secondaryButtonClass}>
              Find the Trailer
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#fbf6ec]">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
          <FoodPlate
            src="/images/salted-knots-with-white-queso-4x3.jpg"
            alt="Salted soft pretzel knots beside a catering tub of white queso dip on dark slate"
            label="Salted Knots & White Queso Dip"
            width={1152}
            height={864}
          />
          <FoodPlate
            src="/images/cinnamon-sugar-knots-with-icing-4x3.jpg"
            alt="Cinnamon Sugar soft pretzel knots beside a catering tub of cream cheese icing on dark slate"
            label="Cinnamon Sugar Knots & Cream Cheese Icing"
            width={1152}
            height={864}
          />
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-12 md:py-16">
          {MENU_CATEGORIES.map((category) => (
            <div key={category.name}>
              <div className="flex items-end justify-between gap-4 border-b border-[#212120]/20 pb-3">
                <h2 className="text-2xl font-bold tracking-[-0.015em] sm:text-3xl">
                  {category.name}
                </h2>
              </div>
              <ul className="divide-y divide-[#212120]/15">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="font-heading text-lg font-bold tracking-[-0.015em]">
                        {item.name}
                      </p>
                      {"note" in item && item.note ? (
                        <p className="mt-1 text-sm text-[#212120]/65">
                          {item.note}
                        </p>
                      ) : null}
                    </div>
                    <p className="shrink-0 font-heading text-xl font-bold text-[#7e1e0e]">
                      {formatMenuPrice(item.price)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-sm text-[#212120]/70">{TAX_NOTE}</p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">
            Feeding a crowd?
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#212120]/75">
            Drop-Off Boxes are $6 per person with 1 pretzel per person. The
            On-Site Food Trailer is $8–$9 per person, depending on the pretzels
            chosen from this menu.
          </p>
          <p className="mt-2 text-sm text-[#212120]/70">
            Catering estimates are before tax. Tax is added on the final invoice.
          </p>
          <div className="mt-6">
            <Link href="/catering" className={primaryButtonClass}>
              See catering options
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
