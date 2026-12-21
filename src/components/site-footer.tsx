import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { NewsletterForm } from "@/components/newsletter-form";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/business";
import { textLinkClass } from "@/lib/editorial";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#212120]/20 bg-[#efe2cc] text-[#212120]">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 text-sm sm:grid-cols-3">
        <div className="flex flex-col gap-3">
          <BrandMark />
          <p className="font-heading text-lg font-bold tracking-[-0.015em]">
            Hand Tied. Real Butter.
          </p>
          <p className="leading-relaxed text-[#212120]/75">
            Pretzel catering for Huntsville and Madison County, plus public
            trailer stops when we are on the road.
          </p>
          <div className="flex flex-col gap-1">
            <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-[#7e1e0e]">
              {BUSINESS_EMAIL}
            </a>
            <a href={BUSINESS_PHONE_TEL} className="hover:text-[#7e1e0e]">
              {BUSINESS_PHONE_DISPLAY}
            </a>
            <p className="text-[#212120]/70">{BUSINESS_LOCATION}</p>
          </div>
          <div className="flex gap-4">
            <a
              href={INSTAGRAM_URL}
              className="hover:text-[#7e1e0e]"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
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
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-heading text-lg font-bold tracking-[-0.015em]">
            Join the Knot-work
          </p>
          <p className="leading-relaxed text-[#212120]/75">
            News, new flavors, and where to find us next.
          </p>
          <NewsletterForm />
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <Link href="/catering" className={textLinkClass}>
            Request Catering
          </Link>
          <Link href="/menu" className="hover:text-[#7e1e0e]">
            Menu
          </Link>
          <Link href="/find-the-trailer" className="hover:text-[#7e1e0e]">
            Find the Trailer
          </Link>
          <Link href="/our-story" className="hover:text-[#7e1e0e]">
            Our Story
          </Link>
          <Link href="/contact" className="hover:text-[#7e1e0e]">
            Contact
          </Link>
          <p className="mt-2 text-xs text-[#212120]/55">{INSTAGRAM_HANDLE}</p>
          <div className="mt-2 flex gap-3 text-[#212120]/65">
            <Link href="/privacy" className="hover:text-[#212120]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#212120]">
              Terms of Service
            </Link>
          </div>
          <p className="mt-3 text-xs text-[#212120]/55">
            {BUSINESS_NAME} · {BUSINESS_LOCATION}
          </p>
        </div>
      </div>
    </footer>
  );
}
