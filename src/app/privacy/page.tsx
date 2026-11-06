export const metadata = {
  title: "Privacy Policy | Hot Knots",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-8 rounded-lg border border-dashed border-brand-gold bg-brand-gold/10 p-4 text-sm text-foreground">
        <strong>Draft — attorney review recommended.</strong> This is
        placeholder text, not legal advice. Please have this reviewed by a
        lawyer before treating it as your official policy.
      </div>

      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: [date]</p>

      <div className="mt-8 flex flex-col gap-6 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a catering inquiry, contact form, or newsletter
            signup on this site, we collect the information you provide —
            such as your name, email address, phone number, and event
            details. We do not collect payment information through this
            website.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            How We Use It
          </h2>
          <p className="mt-2">
            We use the information you submit to respond to inquiries, plan
            catering and events, and — if you sign up — send occasional
            newsletter updates about Hot Knots. We do not sell your
            information to third parties.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Your Choices
          </h2>
          <p className="mt-2">
            You can unsubscribe from our newsletter at any time. To request
            that we delete your information, email us at{" "}
            <a
              href="mailto:adam@hotknotspretzels.com"
              className="text-primary hover:underline"
            >
              adam@hotknotspretzels.com
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            Contact Us
          </h2>
          <p className="mt-2">
            Questions about this policy? Reach out at{" "}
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
