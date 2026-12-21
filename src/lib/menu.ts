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

export function formatMenuPrice(price: number) {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}
