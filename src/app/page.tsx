import Image from "next/image";
import Link from "next/link";
import { FoodPlate } from "@/components/food-plate";
import { InstagramBanner } from "@/components/instagram-banner";
import {
  primaryButtonClass,
  secondaryButtonClass,
  textLinkClass,
} from "@/lib/editorial";
import { CATERING_TAX_NOTE, MENU_CATEGORIES, formatMenuPrice } from "@/lib/menu";

export default function Home() {
  const featured = [
    ...MENU_CATEGORIES[0].items.slice(0, 2),
    ...MENU_CATEGORIES[1].items.slice(0, 2),
  ];

  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <InstagramBanner />
      <section className="border-b border-[#212120]/20">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-16">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
              Huntsville & Madison County
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-[-0.015em] sm:text-6xl">
              Pretzel catering for offices, events, and gatherings
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#212120]/80">
              Skip the cold sandwich trays. Fresh, warm soft pretzels delivered
              to your door or baked live from our trailer. Drop-Off Boxes are $6
              per person. The On-Site Food Trailer is $8–$9 per person. Prices
              are before tax.
            </p>
            <p className="mt-4 font-heading text-2xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
              Hand Tied. Real Butter.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/catering" className={primaryButtonClass}>
                Request Catering
              </Link>
              <Link href="/catering#options" className={secondaryButtonClass}>
                See Options & Pricing
              </Link>
            </div>
            <p className="mt-5 text-sm text-[#212120]/70">
              Looking for a public trailer stop?{" "}
              <Link href="/find-the-trailer" className={textLinkClass}>
                Find the Trailer
              </Link>
              .
            </p>
          </div>
          <FoodPlate
            src="/images/salted-and-cinnamon-sugar-catering-spread-16x9.jpg"
            alt="Salted and Cinnamon Sugar pretzel knots arranged for catering"
            label="Salted & Cinnamon Sugar pretzel knots"
            width={1920}
            height={1080}
            aspect="aspect-[16/10]"
            priority
          />
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <div className="flex flex-col gap-3 border-b border-[#212120]/20 pb-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold tracking-[-0.015em] sm:text-4xl">
              Two ways to feed a crowd
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#212120]/70 md:text-right">
              Drop-Off Boxes and the food trailer are separate menus. {CATERING_TAX_NOTE}
            </p>
          </div>

          <div className="grid md:grid-cols-2">
            <article className="flex flex-col border-b border-[#212120]/20 py-8 md:border-r md:border-b-0 md:pr-10">
              <div className="h-1 w-16 bg-[#7e1e0e]" />
              <h3 className="mt-5 text-3xl font-bold tracking-[-0.015em]">
                Drop-Off Boxes
              </h3>
              <p className="mt-4 font-heading text-4xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                $6 <span className="text-2xl">/ person</span>
              </p>
              <p className="mt-1 text-sm tracking-wide text-[#212120]/70">
                1 pretzel per person · 30-person minimum ($180)
              </p>
              <ul className="mt-6 divide-y divide-[#212120]/15 border-y border-[#212120]/20 text-sm leading-relaxed text-[#212120]/85">
                <li className="py-3">
                  Warm Salted and Cinnamon Sugar pretzel knots with white queso
                  dip and cream cheese icing.
                </li>
                <li className="py-3">
                  $25 delivery (free on orders $300+) · Optional $25 queso warmer
                </li>
                <li className="py-3">Best for offices, schools, meetings & parties</li>
              </ul>
              <div className="mt-6">
                <Link href="/catering" className={primaryButtonClass}>
                  Request Drop-Off Boxes
                </Link>
              </div>
            </article>

            <article className="flex flex-col py-8 md:pl-10">
              <div className="h-1 w-16 bg-[#212120]" />
              <h3 className="mt-5 text-3xl font-bold tracking-[-0.015em]">
                On-Site Food Trailer
              </h3>
              <p className="mt-4 font-heading text-4xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                $8–$9 <span className="text-2xl">/ person</span>
              </p>
              <p className="mt-1 text-sm tracking-wide text-[#212120]/70">
                $8–$9 per person depending on the pretzels chosen · $300 minimum
              </p>
              <ul className="mt-6 divide-y divide-[#212120]/15 border-y border-[#212120]/20 text-sm leading-relaxed text-[#212120]/85">
                <li className="py-3">
                  Full menu of extra large soft pretzels, baked fresh on-site.{" "}
                  <Link href="/menu" className={textLinkClass}>
                    See the $8 and $9 items
                  </Link>
                  .
                </li>
                <li className="py-3">
                  Up to 3 hours of service · Huntsville area
                </li>
                <li className="py-3">Best for weddings, corporate events & festivals</li>
              </ul>
              <div className="mt-6">
                <Link href="/catering" className={primaryButtonClass}>
                  Request the Food Trailer
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#f6efe0]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">How catering works</h2>
          <ol className="mt-8 grid gap-8 border-t border-[#212120]/20 pt-8 md:grid-cols-3 md:gap-10">
            <li>
              <p className="font-heading text-3xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                01
              </p>
              <h3 className="mt-3 text-lg font-bold">Choose your option & guest count</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#212120]/70">
                Pick Drop-Off Boxes or the On-Site Food Trailer, then tell us how
                many people you are feeding.
              </p>
            </li>
            <li>
              <p className="font-heading text-3xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                02
              </p>
              <h3 className="mt-3 text-lg font-bold">Send your event details</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#212120]/70">
                Share the date, serve or event time, location, and any notes. We
                will follow up to confirm availability and pricing.
              </p>
            </li>
            <li>
              <p className="font-heading text-3xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                03
              </p>
              <h3 className="mt-3 text-lg font-bold">50% deposit locks your date</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#212120]/70">
                Once the details are confirmed, a 50% deposit holds the date for
                your event.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#fbf6ec]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">
            What arrives for Drop-Off Boxes
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#212120]/75">
            Each guest gets 1 pretzel. Warm Salted and Cinnamon Sugar pretzel
            knots come with white queso dip and cream cheese icing.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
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
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
              Pop-ups and markets
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.015em]">
              Catch the trailer around town
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-[#212120]/75">
              Catch the Hot Knots trailer at pop-ups, markets, and festivals
              around Huntsville and Madison County. Check the schedule for
              upcoming stops, then come by for extra large soft pretzels baked
              fresh. Feeding an office, event, or gathering? Request catering
              and we will bring the pretzels to you.
            </p>
            <div className="mt-6">
              <Link href="/find-the-trailer" className={secondaryButtonClass}>
                See the trailer schedule
              </Link>
            </div>
          </div>
          <figure>
            <Image
              src="/images/hot-knots-trailer-event-landscape.jpg"
              alt="Hot Knots Pretzels trailer serving customers at an outdoor Huntsville event"
              width={1600}
              height={1200}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/3] w-full border border-[#212120]/25 object-cover"
            />
            <figcaption className="mt-2 border-t border-[#212120]/20 pt-2 text-[0.7rem] tracking-[0.08em] text-[#212120]/80 uppercase">
              On-site at a Huntsville event
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#f6efe0]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <div className="flex flex-col gap-3 border-b border-[#212120]/20 pb-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold tracking-[-0.015em]">From the trailer menu</h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#212120]/70 md:text-right">
              This is the same extra large pretzel menu we bake on-site for
              trailer catering.
            </p>
          </div>
          <ul className="divide-y divide-[#212120]/15">
            {featured.map((item) => (
              <li
                key={item.name}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <p className="font-heading text-lg font-bold tracking-[-0.015em]">
                  {item.name}
                </p>
                <p className="shrink-0 font-heading text-xl font-bold text-[#7e1e0e]">
                  {formatMenuPrice(item.price)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-[#212120]/70">
            Prices are before tax. Tax is added at checkout or on the final
            invoice.
          </p>
          <div className="mt-6">
            <Link href="/menu" className={secondaryButtonClass}>
              View the full menu
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#fbf6ec]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">
            Ready to request catering?
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#212120]/75">
            Tell us the date, guest count, and whether you want Drop-Off Boxes
            or the On-Site Food Trailer. We typically reply within 24 hours.
          </p>
          <div className="mt-6">
            <Link href="/catering" className={primaryButtonClass}>
              Request Catering
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
