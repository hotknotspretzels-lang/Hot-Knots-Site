import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CateringEstimate } from "@/components/catering-estimate";
import { CateringInquiryForm } from "@/components/catering-inquiry-form";
import { CateringOptionLink } from "@/components/catering-option-link";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/business";
import { CATERING_TAX_NOTE } from "@/lib/menu";
import { pageMetadata } from "@/lib/seo";
import { primaryButtonClass, secondaryButtonClass } from "@/lib/editorial";

export const metadata = pageMetadata({
  title: "Catering",
  description:
    "Book Hot Knots pretzel catering in Huntsville and Madison County. Drop-Off Boxes are $6 per person, and the On-Site Food Trailer is $8–$9 per person.",
  path: "/catering",
});

const FAQS = [
  {
    question: "How far in advance should I book?",
    answer:
      "Send your event date through the inquiry form as soon as you have it. We will confirm availability when we reply. Submitting the form does not lock the date.",
  },
  {
    question: "How does the deposit work?",
    answer:
      "A 50% deposit locks your date. We will follow up with the booking details after we review your inquiry.",
  },
  {
    question: "How far do you travel?",
    answer:
      "The On-Site Food Trailer offers up to 3 hours of service in the Huntsville area. Drop-Off Boxes delivery is $25, and free on orders $300+. If your event is farther out, tell us the location in your inquiry and we will confirm whether we can cover it.",
  },
  {
    question: "What comes with Drop-Off Boxes?",
    answer:
      "Each guest gets 1 pretzel. Warm Salted and Cinnamon Sugar pretzel knots come with white queso dip and cream cheese icing. Delivery is $25, and free on orders $300+. A queso warmer is an optional $25 add-on. If you need anything beyond that, note it in your inquiry.",
  },
  {
    question: "How is the food trailer different from drop-off?",
    answer:
      "Drop-Off Boxes are the two catering knot flavors with white queso dip and cream cheese icing, at 1 pretzel per person. The On-Site Food Trailer is a separate offering: the full menu of extra large soft pretzels, baked fresh on-site, at $8–$9 per person depending on the pretzels chosen.",
  },
  {
    question: "What are the minimums?",
    answer:
      "Drop-Off Boxes have a 30-person minimum ($180). The On-Site Food Trailer has a $300 minimum. Catering prices are before tax; tax is added on the final invoice and is not included in the estimate.",
  },
];

export default function CateringPage() {
  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <section className="border-b border-[#212120]/20 bg-[#f6efe0]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            Huntsville & Madison County
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-[-0.015em] sm:text-6xl">
            Crowd-Pleasing Pretzel Catering
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#212120]/80">
            Skip the cold sandwich trays. Fresh, warm soft pretzels delivered to
            your door or baked live from our trailer—starting at $6/person.
            Prices are before tax. Tax is added on the final invoice.
          </p>
          <p className="mt-4 font-heading text-2xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
            Hand Tied. Real Butter.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#inquire" className={primaryButtonClass}>
              Request Catering
            </Link>
            <Link href="#options" className={secondaryButtonClass}>
              See Options & Pricing
            </Link>
          </div>
        </div>
      </section>

      <section id="options" className="scroll-mt-24 border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <div className="flex flex-col gap-3 border-b border-[#212120]/20 pb-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold tracking-[-0.015em] sm:text-4xl">The catering menu</h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#212120]/70 md:text-right">
              Drop-Off Boxes and the food trailer are separate menus. Choose one,
              or tell us if you are not sure yet.
            </p>
          </div>

          <div className="grid md:grid-cols-2">
            <article className="flex flex-col border-b border-[#212120]/20 py-8 md:border-r md:border-b-0 md:pr-10">
              <div className="h-1 w-16 bg-[#7e1e0e]" />
              <h3 className="mt-5 text-3xl font-bold tracking-[-0.015em]">Drop-Off Boxes</h3>
              <p className="mt-4 font-heading text-4xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                $6 <span className="text-2xl">/ person</span>
              </p>
              <p className="mt-1 text-sm tracking-wide text-[#212120]/70">
                1 pretzel per person · 30-person minimum ($180)
              </p>
              <p className="mt-1 text-sm text-[#212120]/65">{CATERING_TAX_NOTE}</p>
              <dl className="mt-6 divide-y divide-[#212120]/15 border-y border-[#212120]/20">
                <Spec
                  label="Portion"
                  value="1 pretzel per person, served as warm Salted and Cinnamon Sugar pretzel knots."
                />
                <Spec
                  label="Included"
                  value="Warm Salted & Cinnamon Sugar pretzel knots with white queso dip and cream cheese icing."
                />
                <Spec
                  label="Delivery"
                  value="$25 delivery (free on orders $300+) · Optional $25 queso warmer"
                />
                <Spec
                  label="Best for"
                  value="Offices, schools, meetings & parties"
                />
              </dl>
              <div className="mt-6 grid gap-5">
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
              <div className="mt-6 md:mt-auto md:pt-6">
                <CateringOptionLink
                  option="drop-off"
                  className={primaryButtonClass}
                >
                  Select Drop-Off Boxes
                </CateringOptionLink>
              </div>
            </article>

            <article className="flex flex-col py-8 md:pl-10">
              <div className="h-1 w-16 bg-[#212120]" />
              <h3 className="mt-5 text-3xl font-bold tracking-[-0.015em]">On-Site Food Trailer</h3>
              <p className="mt-4 font-heading text-4xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
                $8–$9 <span className="text-2xl">/ person</span>
              </p>
              <p className="mt-1 text-sm tracking-wide text-[#212120]/70">
                $8–$9 per person depending on the pretzels chosen · $300 minimum
              </p>
              <p className="mt-1 text-sm text-[#212120]/65">{CATERING_TAX_NOTE}</p>
              <dl className="mt-6 divide-y divide-[#212120]/15 border-y border-[#212120]/20">
                <Spec
                  label="Pricing"
                  value={
                    <>
                      Pricing is $8–$9 per person depending on the pretzels
                      chosen from the full menu.{" "}
                      <Link
                        href="/menu"
                        className="font-medium text-[#7e1e0e] underline decoration-[#7e1e0e]/30 underline-offset-4 hover:decoration-[#7e1e0e]"
                      >
                        See the $8 and $9 items
                      </Link>
                      .
                    </>
                  }
                />
                <Spec
                  label="Included"
                  value="Full menu of extra large soft pretzels baked fresh on-site."
                />
                <Spec
                  label="Service"
                  value="Up to 3 hours of service · Huntsville area"
                />
                <Spec
                  label="Best for"
                  value="Weddings, corporate events & festivals"
                />
              </dl>
              <div className="mt-6 grid gap-5">
                <FoodPlate
                  src="/images/hot-knots-trailer-event-landscape.jpg"
                  alt="Hot Knots Pretzels trailer serving customers at an outdoor Huntsville event"
                  label="On-site at a Huntsville event"
                  width={1600}
                  height={1200}
                />
                <FoodPlate
                  src="/images/hot-knots-trailer-lowe-mill-portrait.jpg"
                  alt="Hot Knots Pretzels trailer in front of the Lowe Mill smokestack in Huntsville"
                  label="Lowe Mill, Huntsville"
                  width={1200}
                  height={1600}
                  objectPosition="object-bottom"
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3 md:mt-auto md:pt-6">
                <CateringOptionLink
                  option="trailer"
                  className={primaryButtonClass}
                >
                  Select Food Trailer
                </CateringOptionLink>
                <Link href="/menu" className={secondaryButtonClass}>
                  See the full menu
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-[#212120]/20 bg-[#f6efe0]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">How it works</h2>
          <ol className="mt-8 grid gap-8 border-t border-[#212120]/20 pt-8 md:grid-cols-3 md:gap-10">
            <HowStep
              step="01"
              title="Choose your option & guest count"
              body="Pick Drop-Off Boxes or the On-Site Food Trailer, then tell us how many people you are feeding."
            />
            <HowStep
              step="02"
              title="Send your event details"
              body="Share the date, serve or event time, location, and any notes. We will follow up to confirm availability and pricing."
            />
            <HowStep
              step="03"
              title="50% deposit locks your date"
              body="Once the details are confirmed, a 50% deposit holds the date for your event."
            />
          </ol>
        </div>
      </section>

      <section className="border-y border-[#212120]/20 bg-[#fbf6ec]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <CateringEstimate />
        </div>
      </section>

      <section id="inquire" className="scroll-mt-24 border-b border-[#212120]/20 bg-[#f6efe0]">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.015em]">Request catering</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-[#212120]/75">
              Tell us about your event and we will get back to you. Prefer email?
              Write{" "}
              <a
                href="mailto:adam@hotknotspretzels.com"
                className="font-medium text-[#7e1e0e] underline decoration-[#7e1e0e]/30 underline-offset-4 hover:decoration-[#7e1e0e]"
              >
                adam@hotknotspretzels.com
              </a>
              .
            </p>
            <div className="mt-8">
              <CateringInquiryForm />
            </div>
          </div>
          <aside className="border-t border-[#212120]/20 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#7e1e0e] uppercase">
              Booking
            </p>
            <ul className="mt-4 divide-y divide-[#212120]/15 border-y border-[#212120]/20 text-sm leading-relaxed">
              <li className="py-3">No payment needed to inquire</li>
              <li className="py-3">We typically reply within 24 hours</li>
              <li className="py-3">50% deposit locks your date once confirmed</li>
              <li className="py-3">Self-contained trailer — no power hookup needed</li>
            </ul>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="hover:text-[#7e1e0e]"
              >
                {BUSINESS_EMAIL}
              </a>
              <a href={BUSINESS_PHONE_TEL} className="hover:text-[#7e1e0e]">
                {BUSINESS_PHONE_DISPLAY}
              </a>
              <a
                href={INSTAGRAM_URL}
                className="hover:text-[#7e1e0e]"
                target="_blank"
                rel="noreferrer"
              >
                {INSTAGRAM_HANDLE}
              </a>
              <a
                href={FACEBOOK_URL}
                className="hover:text-[#7e1e0e]"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </div>
            <p className="mt-8 font-heading text-xl font-bold tracking-[-0.015em] text-[#7e1e0e]">
              Hand Tied. Real Butter.
            </p>
            <p className="mt-1 text-sm text-[#212120]/65">
              Hard Days Call For Soft Pretzels.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-[#efe2cc]">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-[-0.015em]">Catering FAQ</h2>
          <div className="mt-8 divide-y divide-[#212120]/20 border-y border-[#212120]/20">
            {FAQS.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none font-heading text-lg font-bold marker:content-none">
                  <span className="flex items-baseline justify-between gap-4">
                    {item.question}
                    <span className="text-sm font-sans font-medium tracking-wide text-[#7e1e0e] group-open:hidden">
                      Open
                    </span>
                    <span className="hidden text-sm font-sans font-medium tracking-wide text-[#7e1e0e] group-open:inline">
                      Close
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-[#212120]/75">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FoodPlate({
  src,
  alt,
  label,
  width,
  height,
  aspect = "aspect-[4/3]",
  objectPosition = "object-center",
}: {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  aspect?: string;
  objectPosition?: string;
}) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 40vw, 100vw"
        className={`${aspect} w-full border border-[#212120]/25 object-cover ${objectPosition}`}
      />
      <figcaption className="mt-2 border-t border-[#212120]/20 pt-2 text-[0.7rem] tracking-[0.08em] text-[#212120]/80 uppercase">
        {label}
      </figcaption>
    </figure>
  );
}

function Spec({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#7e1e0e] uppercase">
        {label}
      </dt>
      <dd className="leading-relaxed text-[#212120]/85">{value}</dd>
    </div>
  );
}

function HowStep({
  step,
  title,
  body,
}: {
  step: string;
  title: string;
  body: string;
}) {
  return (
    <li>
      <p className="font-heading text-3xl font-bold tracking-[-0.015em] text-[#7e1e0e]">{step}</p>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#212120]/70">{body}</p>
    </li>
  );
}
