export type EventType =
  | "festival"
  | "private_catering"
  | "farmers_market"
  | "street_lot"
  | "corporate"
  | "brewery_bar"
  | "sporting_event"
  | "other";

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  festival: "Festival",
  private_catering: "Private Catering",
  farmers_market: "Farmers Market",
  street_lot: "Street / Lot",
  corporate: "Corporate",
  brewery_bar: "Brewery / Bar",
  sporting_event: "Sporting Event",
  other: "Other",
};

export interface PublicEvent {
  id: string;
  name: string;
  event_date: string;
  event_type: EventType;
  location: string | null;
}

export interface PublicEventDay {
  id: string;
  day_date: string;
  start_time: string | null;
  end_time: string | null;
  events: PublicEvent;
}

export interface MenuCategory {
  id: string;
  name: string;
  sort_order: number;
}

export interface MenuItem {
  id: string;
  category_id: string | null;
  name: string;
  price: number;
  unit_of_measure: string;
  is_active: boolean;
}

export type InquiryType = "catering" | "event_booking" | "general";

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  catering: "Catering",
  event_booking: "Event Booking",
  general: "General",
};
