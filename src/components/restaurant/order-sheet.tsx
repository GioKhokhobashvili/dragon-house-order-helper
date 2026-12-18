import { Bike, Copy, Minus, Phone, Plus, ShoppingBag, Store, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { BUSINESS } from "@/lib/business";
import {
  buildOrderSummary,
  calculateSubtotal,
  formatPrice,
  type OrderDetails,
  type OrderLine,
} from "@/lib/order";

interface OrderSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lines: OrderLine[];
  onQuantityChange: (itemId: string, quantity: number) => void;
  onClear: () => void;
}

export function OrderSheet({
  open,
  onOpenChange,
  lines,
  onQuantityChange,
  onClear,
}: OrderSheetProps) {
  const [orderType, setOrderType] = useState<OrderDetails["orderType"]>("Pickup");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const subtotal = calculateSubtotal(lines);

  async function copyOrder() {
    const summary = buildOrderSummary(lines, { orderType, name, phone, notes });
    try {
      await navigator.clipboard.writeText(summary);
      toast.success("Order details copied", {
        description: "Call us and read your list — we’ll confirm the rest.",
      });
    } catch {
      toast.error("Couldn’t copy automatically", {
        description: `Please call ${BUSINESS.phoneDisplay} and we’ll take your order.`,
      });
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-[92vw] flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b px-6 py-6 pr-14 text-left">
          <SheetTitle className="font-display text-3xl font-semibold tracking-tight">
            Your phone order
          </SheetTitle>
          <SheetDescription className="leading-5">
            Build your list here, then call the restaurant to confirm and place it.
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-secondary text-secondary-foreground">
              <ShoppingBag className="size-7" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold">Your list is empty</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
              Add a few dishes from the menu and they’ll appear here.
            </p>
            <SheetClose asChild>
              <a
                href="#menu"
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
              >
                Browse the menu
              </a>
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="space-y-5">
                {lines.map(({ item, quantity }) => (
                  <div key={item.id} className="border-b pb-5 last:border-b-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-semibold leading-5">{item.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                      <p className="shrink-0 font-display font-semibold text-primary">
                        {formatPrice(item.price * quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border bg-background p-1">
                        <button
                          type="button"
                          className="grid size-8 place-items-center rounded-full hover:bg-secondary"
                          onClick={() => onQuantityChange(item.id, quantity - 1)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          className="grid size-8 place-items-center rounded-full hover:bg-secondary"
                          onClick={() => onQuantityChange(item.id, quantity + 1)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                        onClick={() => onQuantityChange(item.id, 0)}
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  How would you like it?
                </p>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Order type">
                  {(["Pickup", "Delivery"] as const).map((type) => {
                    const Icon = type === "Pickup" ? Store : Bike;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={orderType === type}
                        onClick={() => setOrderType(type)}
                        className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
                          orderType === type
                            ? "border-primary bg-primary text-primary-foreground"
                            : "bg-card text-muted-foreground hover:border-primary/35"
                        }`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <div>
                  <label htmlFor="order-name" className="text-sm font-semibold">
                    Name <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="order-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    placeholder="Your name"
                    className="mt-2 h-11 w-full rounded-xl border bg-background px-3.5 text-sm outline-hidden focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label htmlFor="order-phone" className="text-sm font-semibold">
                    Phone <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    placeholder="Your callback number"
                    className="mt-2 h-11 w-full rounded-xl border bg-background px-3.5 text-sm outline-hidden focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label htmlFor="order-notes" className="text-sm font-semibold">
                    Notes <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    id="order-notes"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Spice level, allergies, delivery details…"
                    rows={3}
                    className="mt-2 w-full resize-none rounded-xl border bg-background px-3.5 py-3 text-sm outline-hidden focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onClear}
                className="mt-5 rounded-md text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-primary"
              >
                Clear order list
              </button>
            </div>

            <div className="border-t bg-card px-6 py-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Subtotal before tax</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Final total confirmed by phone</p>
                </div>
                <p className="font-display text-2xl font-semibold">{formatPrice(subtotal)}</p>
              </div>
              <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="rounded-full px-4"
                  onClick={() => void copyOrder()}
                >
                  <Copy aria-hidden="true" />
                  Copy list
                </Button>
                <Button asChild size="lg" className="rounded-full">
                  <a href={BUSINESS.phoneHref}>
                    <Phone aria-hidden="true" />
                    Call to order
                  </a>
                </Button>
              </div>
              <p className="mt-3 text-center text-[0.7rem] leading-4 text-muted-foreground">
                No payment is taken online. Calling is the final ordering step.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
