import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { NewsletterForm } from "@/components/newsletter-form";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-pretzel-crust bg-pretzel-crust text-pretzel-crust-foreground">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 text-sm sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <BrandMark className="text-pretzel-crust-foreground" />
          <p className="text-pretzel-crust-foreground/80">
            Northern Alabama&apos;s premier soft pretzel vendor.
          </p>
          <div className="mt-1 flex gap-3">
            <a
              href="#"
              className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
              title="Add Instagram link"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
              title="Add Facebook link"
            >
              Facebook
            </a>
            <a
              href="#"
              className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
              title="Add TikTok link"
            >
              TikTok
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-heading text-base">Join the Knot-work</p>
          <p className="text-pretzel-crust-foreground/80">
            News, new flavors, and where to find us next.
          </p>
          <NewsletterForm />
        </div>

        <div className="flex flex-col gap-1 sm:items-end">
          <a
            href="mailto:adam@hotknotspretzels.com"
            className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
          >
            adam@hotknotspretzels.com
          </a>
          <Link
            href="/catering"
            className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
          >
            Catering
          </Link>
          <Link
            href="/menu"
            className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
          >
            Menu
          </Link>
          <Link
            href="/contact"
            className="text-pretzel-crust-foreground/80 hover:text-pretzel-crust-foreground"
          >
            Contact
          </Link>
          <div className="mt-2 flex gap-3">
            <Link
              href="/privacy"
              className="text-pretzel-crust-foreground/60 hover:text-pretzel-crust-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-pretzel-crust-foreground/60 hover:text-pretzel-crust-foreground"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
