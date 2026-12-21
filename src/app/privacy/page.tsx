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
  title: "Privacy Policy",
  description:
    "How Hot Knots Pretzels collects and uses information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
          {BUSINESS_NAME}
        </p>
        <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.015em]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#212120]/70">Last updated: December 20, 2026</p>

        <div className="mt-10 flex flex-col gap-8 leading-relaxed text-[#212120]/80">
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Information We Collect
            </h2>
            <p className="mt-3">
              When you submit a catering inquiry, contact form, or newsletter
              signup on this site, we collect the information you provide —
              such as your name, email address, phone number, and event
              details. We do not collect payment information through this
              website.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              How We Use It
            </h2>
            <p className="mt-3">
              We use the information you submit to respond to inquiries, plan
              catering and events, and — if you sign up — send occasional
              newsletter updates about Hot Knots. We do not sell your
              information to third parties.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Your Choices
            </h2>
            <p className="mt-3">
              You can unsubscribe from our newsletter at any time. To request
              that we delete your information, email us at{" "}
              <a href={`mailto:${BUSINESS_EMAIL}`} className={textLinkClass}>
                {BUSINESS_EMAIL}
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.015em] text-[#212120]">
              Contact Us
            </h2>
            <p className="mt-3">
              Questions about this policy? Reach {BUSINESS_NAME} at{" "}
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
