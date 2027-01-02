export const TAX_NOTE =
  "Prices are before tax. Tax is added at checkout or on the final invoice.";

export const CATERING_TAX_NOTE =
  "Prices are before tax. Tax is added on the final invoice and is not included in the estimate.";

export const MENU_CATEGORIES = [
  {
    name: "Savory Pretzels",
    items: [
      { name: "Salted", price: 8 },
      { name: "Garlic Parm", price: 8 },
      { name: "Pepperoni Pizza", price: 9 },
      { name: "Jalapeno Cheddar", price: 9 },
    ],
  },
  {
    name: "Sweet Pretzels",
    items: [
      { name: "Cinnamon Sugar with Cream Cheese Icing", price: 8 },
      { name: "Peanut Butter Nutella", price: 9 },
      { name: "S'mores", price: 9 },
      { name: "Strawberry Cheesecake", price: 9 },
    ],
  },
  {
    name: "Dips",
    items: [
      {
        name: "Extra Dip",
        price: 2,
        note: "White queso or cream cheese icing",
      },
    ],
  },
] as const;

export const MENU_BOARD = [
  {
    name: "Savory",
    items: [
      {
        name: "Salted w/ Cheese Dip",
        price: 8,
        image: "/images/menu/salted.webp",
        alt: "Salted hand tied soft pretzel on dark slate",
        description:
          "Our classic hand tied knot, dipped in hot butter and finished with a sprinkle of salt. Served with warm cheese dip for dunking.",
      },
      {
        name: "Garlic Parmesan",
        price: 8,
        image: "/images/menu/garlic-parmesan.webp",
        alt: "Garlic Parmesan soft pretzel on dark slate",
        description:
          "Dipped in hot butter, then loaded with Parmesan cheese and our housemade garlic seasoning blend. Served with warm marinara dip.",
      },
      {
        name: "Pepperoni Pizza",
        price: 9,
        image: "/images/menu/pepperoni-pizza.webp",
        alt: "Pepperoni Pizza soft pretzel with melted mozzarella on dark slate",
        description:
          "Dipped in hot butter and topped with pepperoni and melted mozzarella, like your favorite slice in pretzel form. Served with warm marinara dip.",
      },
      {
        name: "Jalapeño Cheddar",
        price: 9,
        image: "/images/menu/jalapeno-cheddar.webp",
        alt: "Jalapeño Cheddar soft pretzel with pickled jalapeños on dark slate",
        description:
          "Dipped in hot butter and baked under pickled jalapeño slices and melted cheddar. A little heat, a lot of cheese. Served with warm cheese dip.",
      },
    ],
  },
  {
    name: "Sweet",
    items: [
      {
        name: "Cinnamon Sugar",
        price: 8,
        image: "/images/menu/cinnamon-sugar.webp",
        alt: "Cinnamon Sugar soft pretzel dusted with powdered sugar on dark slate",
        description:
          "Dipped in hot butter, rolled in our cinnamon sugar blend, and dusted with powdered sugar. Served with house made cream cheese icing dip.",
      },
      {
        name: "S'mores",
        price: 9,
        image: "/images/menu/smores.webp",
        alt: "S'mores soft pretzel with Nutella, marshmallow drizzle, and graham cracker crumbs on dark slate",
        description:
          "Dipped in hot butter, then drizzled with Nutella and marshmallow and finished with graham cracker crumbs. Campfire dessert, no campfire needed.",
      },
      {
        name: "Peanut Butter Nutella",
        price: 9,
        image: "/images/menu/pb-nutella.webp",
        alt: "Peanut Butter Nutella soft pretzel with peanut butter and Nutella drizzle on dark slate",
        description:
          "Dipped in hot butter, drizzled with peanut butter and Nutella, and dusted with powdered sugar.",
      },
      {
        name: "Strawberry Cheesecake",
        price: 9,
        image: "/images/menu/strawberry-cheesecake.webp",
        alt: "Strawberry Cheesecake soft pretzel with strawberry puree on dark slate",
        description:
          "Dipped in hot butter, then topped with strawberry puree, graham cracker crumbs, and powdered sugar. Served with house made cream cheese icing dip.",
      },
    ],
  },
] as const;

export const EXTRA_DIP = {
  name: "Extra Dip",
  price: 2,
  note: "White queso or cream cheese icing",
} as const;

export function formatMenuPrice(price: number) {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}
