import { InquiryForm } from "@/components/inquiry-form";

export const metadata = {
  title: "Contact | Hot Knots",
  description:
    "Get in touch with Hot Knots — Northern Alabama's premier soft pretzel food truck. Questions, menu info, or just want to say hi.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Question about the menu, our schedule, or anything else? Send us a
        message and we&apos;ll get back to you.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <InquiryForm mode="contact" />

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">Email</h2>
            <a
              href="mailto:adam@hotknotspretzels.com"
              className="text-lg text-primary hover:underline"
            >
              adam@hotknotspretzels.com
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">Phone</h2>
            <a
              href="#"
              title="Add phone number"
              className="text-lg text-primary hover:underline"
            >
              (___) ___-____
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">
              Follow us
            </h2>
            <div className="mt-2 flex gap-3">
              <a
                href="#"
                title="Add Instagram link"
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
              >
                Instagram
              </a>
              <a
                href="#"
                title="Add Facebook link"
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
              >
                Facebook
              </a>
              <a
                href="#"
                title="Add TikTok link"
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
