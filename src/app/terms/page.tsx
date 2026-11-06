export const metadata = {
  title: "Terms of Service | Hot Knots",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-8 rounded-lg border border-dashed border-brand-gold bg-brand-gold/10 p-4 text-sm text-foreground">
        <strong>Draft — attorney review recommended.</strong> This is
        placeholder text, not legal advice. Please have this reviewed by a
        lawyer before treating it as your official terms.
      </div>

      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: [date]</p>

      <div className="mt-8 flex flex-col gap-6 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Using This Site
          </h2>
          <p className="mt-2">
            This website is provided by Hot Knots to share our menu,
            schedule, and to accept catering and event inquiries. By using
            this site, you agree to use it only for its intended purpose and
            not to submit false or misleading information through our forms.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Bookings & Inquiries
          </h2>
          <p className="mt-2">
            Submitting a catering or booking inquiry through this site does
            not guarantee availability. We&apos;ll follow up to confirm
            details, pricing, and scheduling before any booking is
            finalized.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Content
          </h2>
          <p className="mt-2">
            All menu items, pricing, and event listings on this site are
            subject to change without notice. We do our best to keep this
            information current, but availability may vary.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Contact Us
          </h2>
          <p className="mt-2">
            Questions about these terms? Reach out at{" "}
            <a
              href="mailto:adam@hotknotspretzels.com"
              className="text-primary hover:underline"
            >
              adam@hotknotspretzels.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
