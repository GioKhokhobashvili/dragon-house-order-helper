import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import { Brand } from "./brand";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";

interface SiteHeaderProps {
  cartCount: number;
  onCartOpen: () => void;
}

const navItems = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our kitchen" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export function SiteHeader({ cartCount, onCartOpen }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Brand />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="hidden rounded-full px-5 md:inline-flex">
            <a href={BUSINESS.phoneHref}>
              <Phone aria-hidden="true" />
              Call to order
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="relative rounded-full px-3 sm:px-4"
            onClick={onCartOpen}
            aria-label={`Open order basket, ${cartCount} items`}
          >
            <ShoppingBag aria-hidden="true" />
            <span className="hidden sm:inline">Your order</span>
            <span className="grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
              {cartCount}
            </span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          className="border-t bg-background px-5 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-4 py-3 font-semibold text-foreground hover:bg-secondary"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={BUSINESS.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
