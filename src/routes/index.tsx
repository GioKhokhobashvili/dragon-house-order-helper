import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Bike,
  ChevronDown,
  Clock3,
  Heart,
  MapPin,
  Phone,
  Plus,
  Quote,
  Sparkles,
  Star,
  Store,
  Utensils,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import dumplingsImage from "@/assets/steamed-dumplings.webp.asset.json";
import eggplantImage from "@/assets/garlic-eggplant.webp.asset.json";
import heroImage from "@/assets/dragon-house-feast.webp.asset.json";
import { MenuSection } from "@/components/restaurant/menu-section";
import { OrderSheet } from "@/components/restaurant/order-sheet";
import { SiteHeader } from "@/components/restaurant/site-header";
import { Button } from "@/components/ui/button";
import { BUSINESS, REVIEWS } from "@/lib/business";
import { MENU_ITEMS, type MenuItem } from "@/lib/menu";
import type { OrderLine } from "@/lib/order";

// Asset paths are served by Lovable, not by external hosts such as Vercel.
const imageOrigin = "https://dragon-house-order-helper.lovable.app";
const restaurantImages = {
  hero: new URL(heroImage.url, imageOrigin).href,
  dumplings: new URL(dumplingsImage.url, imageOrigin).href,
  eggplant: new URL(eggplantImage.url, imageOrigin).href,
};

export const Route = createFileRoute("/")({
  validateSearch: (search): { q?: string | undefined; category?: string | undefined } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Dragon House | Chinese Comfort Food on Staten Island" },
      {
        name: "description",
        content:
          "Explore Dragon House favorites, build your phone order and enjoy generous Chinese-American classics for pickup or local delivery on Staten Island.",
      },
      { property: "og:title", content: "Dragon House | Chinese Comfort Food" },
      {
        property: "og:description",
        content:
          "Generous portions, neighborhood favorites and late-night Chinese food at 280 Sand Ln, Staten Island.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function requiredMenuItem(id: string): MenuItem {
  const item = MENU_ITEMS.find((menuItem) => menuItem.id === id);
  if (!item) throw new Error(`Missing featured menu item: ${id}`);
  return item;
}

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Add your dishes to the order list, choose pickup or delivery, then call +1 (347) 249-1224. You can copy the list so it’s easy to read to our team. Your order is only placed once we confirm it by phone.",
  },
  {
    question: "Do you offer local delivery?",
    answer:
      "Yes, local delivery is available. Call us with your address and we’ll confirm the delivery area, timing and any delivery charge before placing your order.",
  },
  {
    question: "What time does Dragon House close?",
    answer:
      "We’re known for serving the neighborhood late. The uploaded business listing shows opening at 10:30 AM; please call for today’s closing time, especially on weekends and holidays.",
  },
  {
    question: "Can I ask for a dish to be prepared differently?",
    answer:
      "Add your request to the order notes and mention it when you call. We’ll confirm what’s possible. Please always tell us directly about food allergies before ordering.",
  },
];

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderOpen, setOrderOpen] = useState(false);

  const cartLines = useMemo<OrderLine[]>(
    () =>
      MENU_ITEMS.flatMap((item) => {
        const quantity = cart[item.id] ?? 0;
        return quantity > 0 ? [{ item, quantity }] : [];
      }),
    [cart],
  );
  const cartCount = cartLines.reduce((total, line) => total + line.quantity, 0);

  function openOrder() {
    toast.dismiss();
    setOrderOpen(true);
  }

  function addToOrder(item: MenuItem) {
    setCart((current) => ({ ...current, [item.id]: (current[item.id] ?? 0) + 1 }));
    toast.success(`${item.name} added`, {
      action: { label: "View order", onClick: () => openOrder() },
    });
  }

  function updateQuantity(itemId: string, quantity: number) {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[itemId];
      else next[itemId] = quantity;
      return next;
    });
  }

  function updateQuery(query: string) {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, q: query || undefined }),
      replace: true,
    });
  }

  function updateCategory(category: string) {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, category, q: undefined }),
      replace: true,
    });
  }

  const dumplings = requiredMenuItem("steamed-dumplings");
  const eggplant = requiredMenuItem("garlic-eggplant");

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
      <SiteHeader cartCount={cartCount} onCartOpen={() => openOrder()} />

      <main>
        <section className="hero-pattern relative overflow-hidden bg-hero text-hero-foreground">
          <span
            className="pointer-events-none absolute -right-12 -top-32 select-none font-display text-[28rem] leading-none text-hero-foreground/4"
            aria-hidden="true"
          >
            龍
          </span>
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 lg:px-10 lg:py-24">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-hero-foreground/15 bg-hero-foreground/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-gold">
                <MapPin className="size-3.5" aria-hidden="true" />
                Staten Island · Chinese kitchen
              </div>
              <h1 className="mt-7 font-display text-[3.35rem] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[5.25rem]">
                Big flavor.
                <span className="mt-2 block italic text-gold">Your neighborhood favorite.</span>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-hero-foreground/72 sm:text-lg sm:leading-8">
                Generous portions, made-to-order classics and the kind of familiar
                welcome that turns one order into your usual.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-13 rounded-full px-7 text-sm font-bold">
                  <a href="#menu">
                    Explore the menu
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-13 border-hero-foreground/25 bg-transparent px-7 text-sm font-bold text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
                >
                  <a href={BUSINESS.phoneHref}>
                    <Phone aria-hidden="true" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </Button>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex items-center gap-2" aria-label="4.8 out of 5 stars">
                  <span className="font-display text-3xl font-semibold text-gold">4.8</span>
                  <span className="flex text-gold" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} className="size-4" fill="currentColor" />
                    ))}
                  </span>
                </div>
                <span className="h-5 w-px bg-hero-foreground/20" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-hero-foreground/60">
                  Featured guest rating
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[590px] lg:mx-0">
              <div className="absolute -inset-4 rotate-2 rounded-[2.5rem] border border-gold/20" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-lifted">
                <img
                  src={restaurantImages.hero}
                  alt="A generous Dragon House spread with honey chicken wings, dumplings, beef and broccoli, noodles and eggplant"
                  className="aspect-[4/5] w-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-hero/75 to-transparent" aria-hidden="true" />
              </div>
              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border bg-card p-4 text-card-foreground shadow-lifted sm:-left-6 sm:bottom-8">
                <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Clock3 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-muted-foreground">
                    Here after 10 PM
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold">Open late for your cravings</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b bg-card" aria-label="Ordering benefits">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-8 sm:px-8 lg:grid-cols-4 lg:px-10">
            {[
              { icon: Store, title: "Fast pickup", copy: "Your favorites, made to order" },
              { icon: Bike, title: "Local delivery", copy: "Dependable neighborhood drivers" },
              { icon: Clock3, title: "Open late", copy: "Call for tonight’s closing time" },
              { icon: Utensils, title: "Generous portions", copy: "Comfort food that satisfies" },
            ].map(({ icon: Icon, title, copy }) => (
              <div key={title} className="flex items-center gap-3 px-2 sm:px-5">
                <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <h2 className="text-sm font-bold">{title}</h2>
                  <p className="mt-1 hidden text-xs leading-5 text-muted-foreground sm:block">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <MenuSection
          query={search.q ?? ""}
          category={search.category ?? "Popular"}
          onQueryChange={updateQuery}
          onCategoryChange={updateCategory}
          onAdd={addToOrder}
        />

        <section id="story" className="scroll-mt-24 bg-secondary/45 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-end gap-6 lg:grid-cols-2">
              <div>
                <p className="section-kicker">The dishes regulars talk about</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                  Your next usual starts here.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
                From delicate steamed dumplings to silky garlic eggplant, these are
                the plates our guests mention by name — and come back for again.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {[
                { item: dumplings, image: restaurantImages.dumplings, note: "Eight pieces · with dipping sauce" },
                { item: eggplant, image: restaurantImages.eggplant, note: "Vegetarian · gently spicy" },
              ].map(({ item, image, note }) => (
                <article key={item.id} className="group overflow-hidden rounded-[2rem] border bg-card shadow-soft">
                  <div className="overflow-hidden">
                    <img
                      src={image}
                      alt={item.name}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 p-6 sm:p-7">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{note}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      className="size-12 rounded-full"
                      onClick={() => addToOrder(item)}
                      aria-label={`Add ${item.name} to order`}
                    >
                      <Plus className="size-5" aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-6 rounded-[2rem] bg-primary px-6 py-8 text-primary-foreground sm:px-10 lg:grid-cols-[auto_1fr_auto] lg:items-center">
              <Heart className="size-8 text-gold" fill="currentColor" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-semibold">Made with care. Remembered with heart.</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-primary-foreground/75">
                  Guests tell us the owner remembers their usual order. That’s the
                  neighborhood feeling we want every visit to have.
                </p>
              </div>
              <a
                href="#reviews"
                className="inline-flex items-center gap-2 rounded-full text-sm font-bold text-gold underline-offset-4 hover:underline"
              >
                Read guest reviews <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-24 bg-hero py-20 text-hero-foreground sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Neighborhood approved</p>
                <div className="mt-5 flex items-end gap-4">
                  <span className="font-display text-7xl font-semibold leading-none text-gold">4.8</span>
                  <div className="pb-1">
                    <div className="flex text-gold" aria-label="4.8 out of 5 stars">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} className="size-4" fill="currentColor" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-hero-foreground/55">Featured guest rating</p>
                  </div>
                </div>
              </div>
              <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Good food travels fast. So does a good word.
              </h2>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {REVIEWS.map((review) => (
                <figure key={review.name} className="rounded-3xl border border-hero-foreground/12 bg-hero-foreground/5 p-6 sm:p-7">
                  <Quote className="size-6 text-gold" fill="currentColor" aria-hidden="true" />
                  <blockquote className="mt-5 font-display text-xl leading-8 text-hero-foreground/92">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-hero-foreground/12 pt-5">
                    <div>
                      <p className="text-sm font-bold">{review.name}</p>
                      <p className="mt-1 text-xs text-hero-foreground/50">{review.detail}</p>
                    </div>
                    <span className="rounded-full bg-gold/12 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wide text-gold">
                      {review.favorite}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10">
            <div>
              <p className="section-kicker">Your table is closer than you think</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Come by. Pick up. Or let us bring it to you.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
                Find us on Sand Lane for fast pickup, or call to check local delivery
                to your neighborhood.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-full px-6">
                  <a href={BUSINESS.mapsHref} target="_blank" rel="noreferrer">
                    <MapPin aria-hidden="true" />
                    Get directions
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                  <a href={BUSINESS.phoneHref}>
                    <Phone aria-hidden="true" />
                    Call the restaurant
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-lifted sm:p-10">
              <span className="absolute -bottom-20 -right-8 select-none font-display text-[15rem] leading-none text-primary-foreground/7" aria-hidden="true">
                龍
              </span>
              <div className="relative grid gap-8">
                <div className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-foreground/10 text-gold">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/55">Find us</p>
                    <p className="mt-2 font-display text-2xl font-semibold">{BUSINESS.addressLine}</p>
                    <p className="mt-1 text-sm text-primary-foreground/70">{BUSINESS.cityLine}</p>
                  </div>
                </div>
                <div className="h-px bg-primary-foreground/15" />
                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="flex gap-4">
                    <Clock3 className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/55">Hours</p>
                      <p className="mt-2 font-semibold">Opens at 10:30 AM</p>
                      <p className="mt-1 text-sm leading-6 text-primary-foreground/70">Open late · call for today’s closing time</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/55">Order by phone</p>
                      <a href={BUSINESS.phoneHref} className="mt-2 block font-semibold underline-offset-4 hover:underline">
                        {BUSINESS.phoneDisplay}
                      </a>
                      <p className="mt-1 text-sm text-primary-foreground/70">Pickup & local delivery</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-secondary/45 py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:px-10">
            <div>
              <Sparkles className="size-6 text-primary" aria-hidden="true" />
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">Good to know</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                A few quick answers before you order. For anything else, just give us a call.
              </p>
            </div>
            <div className="divide-y border-y">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold marker:hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                    {faq.question}
                    <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="max-w-2xl pb-6 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground pb-24 pt-12 text-background md:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-background/15 pb-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-[14px] bg-primary font-display text-2xl text-primary-foreground">龍</span>
                <div>
                  <p className="font-display text-2xl font-semibold">Dragon House</p>
                  <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-background/50">Chinese Kitchen</p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-6 text-background/60">
                Big flavor, generous portions and a familiar welcome on Sand Lane.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Explore</p>
              <div className="mt-4 grid gap-3 text-sm text-background/70">
                <a href="#menu" className="hover:text-background">Menu</a>
                <a href="#story" className="hover:text-background">Our kitchen</a>
                <a href="#reviews" className="hover:text-background">Guest reviews</a>
                <a href="#faq" className="hover:text-background">FAQs</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Visit & order</p>
              <div className="mt-4 grid gap-3 text-sm text-background/70">
                <a href={BUSINESS.mapsHref} target="_blank" rel="noreferrer" className="hover:text-background">
                  {BUSINESS.addressLine}, {BUSINESS.cityLine}
                </a>
                <a href={BUSINESS.phoneHref} className="hover:text-background">{BUSINESS.phoneDisplay}</a>
                <span>Opens at 10:30 AM · Open late</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-6 text-xs text-background/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Dragon House. All rights reserved.</p>
            <p>Online payment not available · Orders confirmed by phone</p>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr] gap-2 border-t bg-background/95 p-3 backdrop-blur-md md:hidden">
        <Button asChild className="rounded-full">
          <a href={BUSINESS.phoneHref}>
            <Phone aria-hidden="true" /> Call
          </a>
        </Button>
        <Button type="button" variant="outline" className="rounded-full" onClick={() => openOrder()}>
          View order{cartCount ? ` (${cartCount})` : ""}
        </Button>
      </div>

      <OrderSheet
        open={orderOpen}
        onOpenChange={setOrderOpen}
        lines={cartLines}
        onQuantityChange={updateQuantity}
        onClear={() => setCart({})}
      />
    </div>
  );
}
