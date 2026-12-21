export const CATERING_OPTIONS = [
  {
    value: "drop-off",
    label: "Drop-Off Boxes",
  },
  {
    value: "trailer",
    label: "On-Site Food Trailer",
  },
  {
    value: "unsure",
    label: "Not sure yet",
  },
] as const;

export type CateringOptionValue = (typeof CATERING_OPTIONS)[number]["value"];

export const FULFILLMENT_OPTIONS = [
  {
    value: "delivery",
    label: "Delivery",
    hint: "$25 delivery, free on orders $300+",
  },
  {
    value: "pickup",
    label: "Pickup",
    hint: "Pick up the boxes yourself — no delivery fee",
  },
] as const;

export type FulfillmentValue = (typeof FULFILLMENT_OPTIONS)[number]["value"];

export function isFulfillmentValue(
  value: string | null | undefined,
): value is FulfillmentValue {
  return FULFILLMENT_OPTIONS.some((option) => option.value === value);
}

export function fulfillmentLabel(value: string | null): string | null {
  return (
    FULFILLMENT_OPTIONS.find((option) => option.value === value)?.label ?? null
  );
}

export const FLAVOR_SPLITS = [
  {
    value: "50-50",
    label: "50/50 Mix",
    hint: "Half Salted, half Cinnamon Sugar",
    badge: "Most popular",
    summary: "50/50 Mix",
  },
  {
    value: "mostly-salted",
    label: "Mostly Salted (70/30)",
    hint: "70% Salted, 30% Cinnamon Sugar",
    badge: null,
    summary: "Mostly Salted (70/30)",
  },
  {
    value: "all-salted",
    label: "All Salted",
    hint: "With white queso",
    badge: null,
    summary: "All Salted (with white queso)",
  },
  {
    value: "all-cinnamon",
    label: "All Cinnamon Sugar",
    hint: "With cream cheese icing",
    badge: null,
    summary: "All Cinnamon Sugar (with cream cheese icing)",
  },
] as const;

export const DEFAULT_FLAVOR_SPLIT = "50-50";

export type FlavorSplitValue = (typeof FLAVOR_SPLITS)[number]["value"];

export function isFlavorSplitValue(
  value: string | null | undefined,
): value is FlavorSplitValue {
  return FLAVOR_SPLITS.some((split) => split.value === value);
}

export function flavorSplitSummary(value: string | null): string | null {
  return FLAVOR_SPLITS.find((split) => split.value === value)?.summary ?? null;
}

export const DROP_OFF = {
  pricePerPerson: 6,
  minimumGuests: 30,
  minimumTotal: 180,
  deliveryFee: 25,
  freeDeliveryMinimum: 300,
  warmerFee: 25,
} as const;

export const TRAILER = {
  pricePerPersonLow: 8,
  pricePerPersonHigh: 9,
  minimumTotal: 300,
} as const;

export function cateringOptionLabel(value: string | null): string | null {
  return CATERING_OPTIONS.find((option) => option.value === value)?.label ?? null;
}

export function estimateDropOff(options: {
  guestCount: number;
  includeDelivery: boolean;
  includeWarmer: boolean;
}) {
  const billedGuests = Math.max(options.guestCount, DROP_OFF.minimumGuests);
  const foodTotal = billedGuests * DROP_OFF.pricePerPerson;
  const freeDelivery = foodTotal >= DROP_OFF.freeDeliveryMinimum;
  const deliveryTotal =
    options.includeDelivery && !freeDelivery ? DROP_OFF.deliveryFee : 0;
  const warmerTotal = options.includeWarmer ? DROP_OFF.warmerFee : 0;

  return {
    billedGuests,
    usedMinimum: options.guestCount < DROP_OFF.minimumGuests,
    foodTotal,
    freeDelivery,
    deliveryTotal,
    warmerTotal,
    total: foodTotal + deliveryTotal + warmerTotal,
  };
}

export function estimateTrailer(guestCount: number) {
  const low = Math.max(guestCount * TRAILER.pricePerPersonLow, TRAILER.minimumTotal);
  const high = Math.max(
    guestCount * TRAILER.pricePerPersonHigh,
    TRAILER.minimumTotal,
  );

  return {
    usedMinimum:
      guestCount * TRAILER.pricePerPersonLow < TRAILER.minimumTotal,
    low,
    high,
  };
}

export function formatUsd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}
