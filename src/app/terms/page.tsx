import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
} from "@/lib/business";
import { pageMetadata } from "@/lib/seo";
import { textLinkClass } from "@/lib/editorial";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the Hot Knots Pretzels website, menu, schedule, and inquiry forms.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
          {BUSINESS_NAME}
        </p>
        <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.015em]">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-[#212120]/70">Last updated: December 20, 2026</p>

        <div className="mt-10 flex flex-col gap-8 leading-relaxed text-[#212120]/80">
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Using This Site
            </h2>
            <p className="mt-3">
              This website is provided by {BUSINESS_NAME} to share our menu,
              schedule, and to accept catering and event inquiries. By using
              this site, you agree to use it only for its intended purpose and
              not to submit false or misleading information through our forms.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Bookings & Inquiries
            </h2>
            <p className="mt-3">
              Submitting a catering or booking inquiry through this site does
              not guarantee availability. We&apos;ll follow up to confirm
              details, pricing, and scheduling before any booking is
              finalized. Catering prices are before tax; tax is added on the
              final invoice.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Content
            </h2>
            <p className="mt-3">
              All menu items, pricing, and event listings on this site are
              subject to change without notice. We do our best to keep this
              information current, but availability may vary.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Contact Us
            </h2>
            <p className="mt-3">
              Questions about these terms? Reach {BUSINESS_NAME} at{" "}
              <a href={`mailto:${BUSINESS_EMAIL}`} className={textLinkClass}>
                {BUSINESS_EMAIL}
              </a>
              ,{" "}
              <a href={BUSINESS_PHONE_TEL} className={textLinkClass}>
                {BUSINESS_PHONE_DISPLAY}
              </a>
              , or {BUSINESS_LOCATION}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
