import type {
  CateringOptionValue,
  FlavorSplitValue,
  FulfillmentValue,
} from "@/lib/catering";

export const CATERING_PREFILL_EVENT = "hotknots-catering-prefill";

export type CateringPrefill = {
  option?: CateringOptionValue;
  guestCount?: number;
  notes?: string;
  quesoWarmer?: boolean;
  flavorSplit?: FlavorSplitValue;
  fulfillment?: FulfillmentValue;
};

export function dispatchCateringPrefill(detail: CateringPrefill) {
  window.dispatchEvent(
    new CustomEvent<CateringPrefill>(CATERING_PREFILL_EVENT, { detail }),
  );
}
