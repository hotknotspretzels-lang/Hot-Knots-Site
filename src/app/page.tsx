import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase";
import type { MenuItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { InquiryForm } from "@/components/inquiry-form";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = createClient();
  const { data: menuItems } = await supabase
    .from("menu_items")
    .select("*")
    .eq("is_active", true)
    .order("name", { ascending: true })
    .limit(3);

  const featured = (menuItems ?? []) as MenuItem[];

  return (
    <div className="flex flex-col">
      <section className="border-b bg-accent/30">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Hand Tied. Bold Flavor.
              <br />
              Made Fresh for You.
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Hot Knots brings hand-tied soft pretzels to festivals, markets,
              breweries, and private events. Come find us, or book us for yours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/find-the-trailer">Find Us Today</Link>}
              />
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                className="md:hidden"
                render={<Link href="/#book">Book the Truck</Link>}
              />
            </div>
            <Image
              src="/trailer.jpg"
              alt="The Hot Knots Pretzels trailer"
              width={1500}
              height={2000}
              sizes="(min-width: 768px) 480px, 100vw"
              priority
              className="aspect-[4/3] w-full rounded-xl border object-cover shadow-sm"
            />
          </div>
          <div
            id="book"
            className="scroll-mt-24 rounded-xl border bg-card p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">Book the Truck</h2>
            <p className="mt-1 mb-4 text-sm text-muted-foreground">
              Weddings, corporate events, block parties — tell us about yours
              and we&apos;ll get back to you.
            </p>
            <InquiryForm mode="catering" />
          </div>
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="border-t bg-accent/30">
          <div className="mx-auto w-full max-w-5xl px-4 py-16">
            <h2 className="mb-6 text-2xl font-semibold">From the menu</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {featured.map((item) => (
                <Card key={item.id}>
                  <CardHeader>
                    <CardTitle className="flex items-baseline justify-between text-base">
                      <span>{item.name}</span>
                      <span className="text-muted-foreground">
                        ${item.price.toFixed(2)}
                      </span>
                    </CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <div className="mt-6">
              <Button
                variant="link"
                className="px-0"
                nativeButton={false}
                render={<Link href="/menu">View Full Menu →</Link>}
              />
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
