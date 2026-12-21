import Image from "next/image";
import Link from "next/link";
import { FoodPlate } from "@/components/food-plate";
import { pageMetadata } from "@/lib/seo";
import { primaryButtonClass, secondaryButtonClass } from "@/lib/editorial";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "Hot Knots Pretzels serves Huntsville and Madison County with Hand Tied soft pretzels, real butter, Drop-Off Catering Boxes, and the On-Site Food Trailer.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <section className="border-b border-[#212120]/20">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            Huntsville & Madison County
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-[-0.015em] sm:text-6xl">
            Our Story
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#212120]/80">
            Hot Knots Pretzels is a Huntsville pretzel bakery on wheels and a
            catering kitchen for offices, events, and gatherings. The work is
            simple and specific: dough tied by hand, baked with real butter, and
            served warm.
          </p>
          <p className="mt-4 font-heading text-2xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
            Hand Tied. Real Butter.
          </p>
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.015em]">
              The craft is in the knot
            </h2>
            <p className="mt-4 leading-relaxed text-[#212120]/80">
              Every pretzel starts as dough that is Hand Tied, then baked fresh.
              Real butter is part of the bake, not an afterthought. That is the
              standard whether the pretzels leave as Drop-Off Boxes or come off
              the trailer window.
            </p>
            <p className="mt-4 leading-relaxed text-[#212120]/80">
              We serve Huntsville and Madison County in two ways. Drop-Off
              Catering Boxes bring Salted and Cinnamon Sugar pretzel knots with
              white queso dip and cream cheese icing to offices, meetings, and
              parties. The On-Site Food Trailer bakes the full extra large
              pretzel menu live, with up to 3 hours of service in the Huntsville
              area.
            </p>
          </div>
          <FoodPlate
            src="/images/salted-knots-with-white-queso-4x3.jpg"
            alt="Salted soft pretzel knots beside a catering tub of white queso dip on dark slate"
            label="Hand Tied knots with white queso dip"
            width={1152}
            height={864}
          />
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#fbf6ec]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">
            Catering for gatherings, pretzels around town
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[#212120]/80">
            Hot Knots serves offices, events, and gatherings across Huntsville
            and Madison County with Drop-Off Boxes and the On-Site Food Trailer.
            If you are feeding a group, the catering page has both options, the
            minimums, and a request form. Locals can also catch the trailer at
            pop-ups, markets, and festivals around town; upcoming stops are
            listed on Find the Trailer.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <figure>
              <Image
                src="/images/hot-knots-trailer-lowe-mill-portrait.jpg"
                alt="Hot Knots Pretzels trailer in front of the Lowe Mill smokestack in Huntsville"
                width={1200}
                height={1600}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[4/5] w-full border border-[#212120]/25 object-cover object-bottom"
              />
              <figcaption className="mt-2 border-t border-[#212120]/20 pt-2 text-[0.7rem] tracking-[0.08em] text-[#212120]/80 uppercase">
                Lowe Mill, Huntsville
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/images/hot-knots-trailer-event-landscape.jpg"
                alt="Hot Knots Pretzels trailer serving customers at an outdoor Huntsville event"
                width={1600}
                height={1200}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[4/5] w-full border border-[#212120]/25 object-cover"
              />
              <figcaption className="mt-2 border-t border-[#212120]/20 pt-2 text-[0.7rem] tracking-[0.08em] text-[#212120]/80 uppercase">
                Serving a Huntsville event
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-[#f6efe0]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">
            Planning food for a group?
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#212120]/75">
            Drop-Off Boxes are $6 per person with 1 pretzel per person. The
            On-Site Food Trailer is $8–$9 per person. Prices are before tax.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/catering" className={primaryButtonClass}>
              Request Catering
            </Link>
            <Link href="/find-the-trailer" className={secondaryButtonClass}>
              Find the Trailer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
