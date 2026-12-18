import { describe, expect, it } from "vitest";

import { MENU_ITEMS } from "@/lib/menu";
import { buildOrderSummary, calculateSubtotal } from "@/lib/order";

function item(id: string) {
  const match = MENU_ITEMS.find((menuItem) => menuItem.id === id);
  if (!match) throw new Error(`Missing test menu item: ${id}`);
  return match;
}

describe("phone order calculations", () => {
  it("adds each dish using its selected quantity", () => {
    const subtotal = calculateSubtotal([
      { item: item("steamed-dumplings"), quantity: 2 },
      { item: item("honey-wings"), quantity: 1 },
    ]);

    expect(subtotal).toBe(31.85);
  });

  it("returns zero for an empty basket", () => {
    expect(calculateSubtotal([])).toBe(0);
  });

  it("prepares the selected dishes and customer notes for the phone call", () => {
    const summary = buildOrderSummary(
      [{ item: item("garlic-eggplant"), quantity: 2 }],
      {
        orderType: "Delivery",
        name: "Nino",
        phone: "555-0100",
        notes: "No chili, please",
      },
    );

    expect(summary).toContain("2 × Eggplant in Garlic Sauce — $27.90");
    expect(summary).toContain("Order type: Delivery");
    expect(summary).toContain("No chili, please");
    expect(summary).toContain("Subtotal before tax: $27.90");
  });
});
