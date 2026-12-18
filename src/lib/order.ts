import type { MenuItem } from "./menu";

export interface OrderLine {
  item: MenuItem;
  quantity: number;
}

export interface OrderDetails {
  orderType: "Pickup" | "Delivery";
  name: string;
  phone: string;
  notes: string;
}

export function calculateSubtotal(lines: OrderLine[]): number {
  const cents = lines.reduce(
    (total, line) => total + Math.round(line.item.price * 100) * line.quantity,
    0,
  );
  return cents / 100;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function buildOrderSummary(lines: OrderLine[], details: OrderDetails): string {
  const itemLines = lines.map(
    ({ item, quantity }) =>
      `${quantity} × ${item.name} — ${formatPrice(item.price * quantity)}`,
  );
  const subtotal = formatPrice(calculateSubtotal(lines));
  const customerLines = [
    details.name.trim() ? `Name: ${details.name.trim()}` : "",
    details.phone.trim() ? `Phone: ${details.phone.trim()}` : "",
    details.notes.trim() ? `Notes: ${details.notes.trim()}` : "",
  ].filter(Boolean);

  return [
    "DRAGON HOUSE — PHONE ORDER",
    `Order type: ${details.orderType}`,
    "",
    ...itemLines,
    "",
    `Subtotal before tax: ${subtotal}`,
    ...customerLines,
    "",
    "Please confirm availability, final total and pickup or delivery time by phone.",
  ].join("\n");
}
