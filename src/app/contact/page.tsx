import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { primaryButtonClass, textLinkClass } from "@/lib/editorial";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Hot Knots Pretzels in Huntsville. Catering requests go through the catering form. General questions can use this page.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <section className="border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto max-w-5xl px-4 py-10 md:py-12">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            Catering inquiries
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.015em] sm:text-4xl">
            Planning food for an office, event, or gathering?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#212120]/80">
            Use the catering request form. It collects guest count, date, serve
            or event time, flavor split, and whether you want Drop-Off Boxes or
            the On-Site Food Trailer. This contact page is for general questions.
          </p>
          <div className="mt-6">
            <Link href="/catering" className={primaryButtonClass}>
              Request Catering
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            General questions
          </p>
          <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.015em] sm:text-6xl">
            Contact
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#212120]/80">
            Question about the menu, a public trailer stop, or anything else?
            Send a message and we will get back to you.
          </p>

          <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,1fr)_18rem]">
            <InquiryForm />

            <aside className="border-t border-[#212120]/20 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#7e1e0e] uppercase">
                Reach us
              </p>
              <ul className="mt-4 divide-y divide-[#212120]/15 border-y border-[#212120]/20 text-sm leading-relaxed">
                <li className="py-3">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#7e1e0e] uppercase">
                    Email
                  </p>
                  <a href={`mailto:${BUSINESS_EMAIL}`} className={`mt-1 inline-block ${textLinkClass}`}>
                    {BUSINESS_EMAIL}
                  </a>
                </li>
                <li className="py-3">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#7e1e0e] uppercase">
                    Phone
                  </p>
                  <a href={BUSINESS_PHONE_TEL} className={`mt-1 inline-block ${textLinkClass}`}>
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </li>
                <li className="py-3">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#7e1e0e] uppercase">
                    Location
                  </p>
                  <p className="mt-1">{BUSINESS_LOCATION}</p>
                </li>
                <li className="py-3">
                  <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#7e1e0e] uppercase">
                    Follow
                  </p>
                  <div className="mt-2 flex flex-col gap-1">
                    <a
                      href={INSTAGRAM_URL}
                      className="hover:text-[#7e1e0e]"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Instagram {INSTAGRAM_HANDLE}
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
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
