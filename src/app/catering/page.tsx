import Image from "next/image";
import Link from "next/link";
import { CateringEstimate } from "@/components/catering-estimate";
import { CateringInquiryForm } from "@/components/catering-inquiry-form";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Catering | Hot Knots Pretzels",
  description:
    "Book Hot Knots pretzel catering in Huntsville and Madison County. Drop-Off Office Boxes are $6 per person, and the On-Site Food Trailer is $8–$9 per person.",
};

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
      "The On-Site Food Trailer offers up to 3 hours of service in the Huntsville area. Drop-Off Office Boxes include optional $25 delivery. If your event is farther out, tell us the location in your inquiry and we will confirm whether we can cover it.",
  },
  {
    question: "What comes with Drop-Off Office Boxes?",
    answer:
      "Warm Salted and Cinnamon Sugar pretzel knots with white queso dip and cream cheese icing. Delivery is $25, and a queso warmer is an optional $25 add-on. If you need anything beyond that, note it in your inquiry.",
  },
  {
    question: "How is the food trailer different from drop-off?",
    answer:
      "Drop-Off Office Boxes are the two catering knot flavors with white queso dip and cream cheese icing. The On-Site Food Trailer is a separate offering: the full menu of extra large soft pretzels, baked fresh on-site.",
  },
  {
    question: "What are the minimums?",
    answer:
      "Drop-Off Office Boxes have a 30-person minimum ($180). The On-Site Food Trailer has a $300 minimum.",
  },
];

export default function CateringPage() {
  return (
    <div className="bg-[#f6e2cd] text-[#212120]">
      <section className="bg-[#212120] text-[#f6e2cd]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
          <div className="flex flex-col items-start gap-5">
            <p className="text-sm font-semibold tracking-[0.18em] text-[#e7af4e] uppercase">
              Huntsville & Madison County
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Pretzel Catering
            </h1>
            <p className="max-w-xl text-lg text-[#f6e2cd]/85">
              Two easy ways to feed a crowd: Drop-Off Office Boxes for the
              office, or the On-Site Food Trailer for a full event. Per-person
              pricing and minimums are listed below.
            </p>
            <p className="font-heading text-xl text-[#e7af4e]">
              Hand Tied. Real Butter.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                nativeButton={false}
                className="bg-[#e7af4e] text-[#212120] hover:bg-[#e7af4e]/85"
                render={<Link href="#inquire">Request catering</Link>}
              />
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                className="border-[#f6e2cd]/40 bg-transparent text-[#f6e2cd] hover:bg-[#f6e2cd]/10 hover:text-[#f6e2cd]"
                render={<Link href="#options">See pricing</Link>}
              />
            </div>
          </div>
          <Image
            src="/images/salted-and-cinnamon-sugar-catering-spread-16x9.jpg"
            alt="Cinnamon Sugar pretzel knots on the left and Salted pretzel knots on the right, arranged on dark slate"
            width={1920}
            height={1080}
            sizes="(min-width: 768px) 50vw, 100vw"
            preload
            className="aspect-video w-full rounded-2xl object-cover shadow-lg ring-1 ring-[#e7af4e]/30"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          <FlavorCard
            src="/images/salted-catering-knots-hero-4x3.jpg"
            alt="Salted soft pretzel knots with coarse salt on dark slate"
            label="Salted Knots"
            width={1600}
            height={1200}
          />
          <FlavorCard
            src="/images/cinnamon-sugar-catering-knots-hero-4x3.jpg"
            alt="Cinnamon Sugar soft pretzel knots dusted with sugar on dark slate"
            label="Cinnamon Sugar Knots"
            width={1600}
            height={1200}
          />
          <FlavorCard
            src="/images/catering-dips-queso-and-icing-4x3.jpg"
            alt="Catering tubs of white queso dip on the left and cream cheese icing on the right, on dark slate"
            label="White Queso Dip & Cream Cheese Icing"
            width={1152}
            height={864}
          />
        </div>
      </section>

      <section id="options" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-6 max-w-2xl">
          <h2 className="text-3xl font-bold">Two catering options</h2>
          <p className="mt-2 text-[#212120]/75">
            Drop-off boxes and the food trailer are separate menus. Choose the
            one that fits your event, or tell us if you are not sure yet.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="flex flex-col rounded-2xl border-2 border-[#7e1e0e] bg-[#7e1e0e] p-6 text-[#f6e2cd] shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-[#e7af4e] uppercase">
              Drop-Off Office Boxes
            </p>
            <p className="mt-3 font-heading text-4xl font-bold">
              $6 <span className="text-2xl font-semibold">/ person</span>
            </p>
            <p className="mt-1 text-[#e7af4e]">30-person minimum ($180)</p>
            <p className="mt-4 text-[#f6e2cd]/90">
              Warm Salted & Cinnamon Sugar pretzel knots with white queso dip
              and cream cheese icing.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-[#f6e2cd]/85">
              <li>$25 delivery · Optional $25 queso warmer</li>
              <li>Offices, schools, meetings & parties</li>
            </ul>
          </article>

          <article className="flex flex-col rounded-2xl border-2 border-[#a42713] bg-[#212120] p-6 text-[#f6e2cd] shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-[#e7af4e] uppercase">
              On-Site Food Trailer
            </p>
            <p className="mt-3 font-heading text-4xl font-bold">
              $8–$9 <span className="text-2xl font-semibold">/ person</span>
            </p>
            <p className="mt-1 text-[#e7af4e]">$300 minimum</p>
            <p className="mt-4 text-[#f6e2cd]/90">
              Full menu of extra large soft pretzels baked fresh on-site.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-[#f6e2cd]/85">
              <li>Up to 3 hours of service · Huntsville area</li>
              <li>Weddings, corporate events & festivals</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="border-y border-[#7e1e0e]/15 bg-[#fffcf5]">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            <HowStep
              step="1"
              title="Choose your option & guest count"
              body="Pick Drop-Off Office Boxes or the On-Site Food Trailer, then tell us how many people you are feeding."
            />
            <HowStep
              step="2"
              title="Send your event details"
              body="Share the date, location, and any notes. We will follow up to confirm availability and pricing."
            />
            <HowStep
              step="3"
              title="50% deposit locks your date"
              body="Once the details are confirmed, a 50% deposit holds the date for your event."
            />
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <CateringEstimate />
      </section>

      <section id="inquire" className="scroll-mt-24 border-y border-[#7e1e0e]/15 bg-[#fffcf5]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <h2 className="text-3xl font-bold">Request catering</h2>
            <p className="mt-2 max-w-2xl text-[#212120]/75">
              Tell us about your event and we will get back to you. Prefer email?
              Write{" "}
              <a
                href="mailto:adam@hotknotspretzels.com"
                className="font-medium text-[#a42713] hover:underline"
              >
                adam@hotknotspretzels.com
              </a>
              .
            </p>
            <div className="mt-6">
              <CateringInquiryForm />
            </div>
          </div>
          <aside className="h-fit rounded-2xl bg-[#212120] p-5 text-[#f6e2cd]">
            <p className="font-heading text-xl text-[#e7af4e]">Book with Hot Knots</p>
            <p className="mt-2 text-sm text-[#f6e2cd]/80">
              50% deposit locks your date.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <a
                href="mailto:adam@hotknotspretzels.com"
                className="hover:text-[#e7af4e]"
              >
                adam@hotknotspretzels.com
              </a>
              <a
                href="https://www.instagram.com/hotknots_pretzels/"
                className="hover:text-[#e7af4e]"
                target="_blank"
                rel="noreferrer"
              >
                @hotknots_pretzels
              </a>
            </div>
            <p className="mt-6 font-heading text-lg">Hand Tied. Real Butter.</p>
            <p className="mt-1 text-sm text-[#f6e2cd]/80">
              Hard Days Call For Soft Pretzels.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold">Catering FAQ</h2>
        <div className="mt-6 divide-y divide-[#7e1e0e]/15 rounded-2xl border border-[#7e1e0e]/15 bg-[#fffcf5]">
          {FAQS.map((item) => (
            <details key={item.question} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-heading text-lg font-semibold marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-[#a42713] group-open:hidden">+</span>
                  <span className="hidden text-[#a42713] group-open:inline">–</span>
                </span>
              </summary>
              <p className="mt-2 text-[#212120]/75">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function FlavorCard({
  src,
  alt,
  label,
  width,
  height,
}: {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-[#212120] shadow-sm">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 33vw, 100vw"
        className="aspect-[4/3] w-full object-cover"
      />
      <figcaption className="px-4 py-3 text-center font-heading text-base font-semibold tracking-wide text-[#e7af4e] uppercase sm:text-lg">
        {label}
      </figcaption>
    </figure>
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
    <li className="rounded-2xl border border-[#7e1e0e]/15 bg-[#f6e2cd]/60 p-5">
      <p className="flex size-8 items-center justify-center rounded-full bg-[#a42713] text-sm font-bold text-[#f6e2cd]">
        {step}
      </p>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-[#212120]/75">{body}</p>
    </li>
  );
}
