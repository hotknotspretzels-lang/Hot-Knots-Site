import { createClient } from "@/lib/supabase";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { PhotoPlaceholder } from "@/components/photo-placeholder";

export const metadata = {
  title: "Menu | Hot Knots",
  description:
    "See the full Hot Knots menu — hand-twisted soft pretzels, dips, and drinks from Northern Alabama's premier soft pretzel food truck.",
};

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const supabase = createClient();

  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase
      .from("menu_categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("menu_items")
      .select("*")
      .eq("is_active", true)
      .order("name", { ascending: true }),
  ]);

  const categoryList = (categories ?? []) as MenuCategory[];
  const itemList = (items ?? []) as MenuItem[];

  const uncategorized = itemList.filter((i) => !i.category_id);
  const groups = [
    ...categoryList.map((c) => ({
      category: c,
      items: itemList.filter((i) => i.category_id === c.id),
    })),
    ...(uncategorized.length > 0
      ? [{ category: null, items: uncategorized }]
      : []),
  ].filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold">Menu</h1>
      <p className="mt-2 text-muted-foreground">
        Hand-twisted soft pretzels — served hot off the truck.
      </p>

      {groups.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          Our menu is being updated — check back soon.
        </p>
      ) : (
        <div className="mt-10 flex flex-col gap-12">
          {groups.map((group) => (
            <div key={group.category?.id ?? "uncategorized"}>
              <h2 className="mb-4 text-xl font-semibold">
                {group.category?.name ?? "Menu"}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {group.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-lg border bg-card p-3"
                  >
                    <PhotoPlaceholder
                      label={item.name}
                      aspect="aspect-square"
                    />
                    <div className="flex items-baseline justify-between">
                      <span className="font-medium">{item.name}</span>
                      <span className="font-medium text-primary">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
