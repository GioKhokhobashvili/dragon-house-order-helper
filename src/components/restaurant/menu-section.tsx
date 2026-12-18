import { Plus, Search, X } from "lucide-react";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from "@/lib/menu";
import { formatPrice } from "@/lib/order";

interface MenuSectionProps {
  query: string;
  category: string;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onAdd: (item: MenuItem) => void;
}

export function MenuSection({
  query,
  category,
  onQueryChange,
  onCategoryChange,
  onAdd,
}: MenuSectionProps) {
  const selectedCategory =
    MENU_CATEGORIES.find((entry) => entry === category) ?? "Popular";
  const normalizedQuery = query.trim().toLowerCase();

  const visibleItems = useMemo(
    () =>
      MENU_ITEMS.filter((item) => {
        if (normalizedQuery) {
          return `${item.name} ${item.description} ${item.category}`
            .toLowerCase()
            .includes(normalizedQuery);
        }
        return selectedCategory === "Popular"
          ? item.popular
          : item.category === selectedCategory;
      }),
    [normalizedQuery, selectedCategory],
  );

  return (
    <section id="menu" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(320px,0.55fr)]">
          <div>
            <p className="section-kicker">Made to be your usual</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              Pick a favorite. Find a new one.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Familiar Chinese-American classics, prepared to order. Add dishes to
              your list, then call us to place your order.
            </p>
          </div>
          <div className="relative">
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <Search
              className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search dumplings, chicken, noodles…"
              suppressHydrationWarning
              className="h-14 w-full appearance-none rounded-full border bg-card pl-13 pr-12 text-sm text-foreground shadow-soft outline-hidden transition focus:border-primary focus:ring-2 focus:ring-ring/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                className="absolute right-4 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
                aria-label="Clear menu search"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <div
          className="scrollbar-none -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
          role="group"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => onCategoryChange(entry)}
              aria-pressed={!normalizedQuery && selectedCategory === entry}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                !normalizedQuery && selectedCategory === entry
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:border-primary/35 hover:text-primary"
              }`}
            >
              {entry}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4" aria-live="polite">
          <p className="text-sm text-muted-foreground">
            {normalizedQuery
              ? `${visibleItems.length} result${visibleItems.length === 1 ? "" : "s"} for “${query.trim()}”`
              : `${visibleItems.length} dishes in ${selectedCategory}`}
          </p>
          <p className="hidden text-xs font-medium text-muted-foreground sm:block">
            Prices shown before tax
          </p>
        </div>

        {visibleItems.length ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group grid grid-cols-[minmax(0,1fr)_auto] gap-5 rounded-3xl border bg-card p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-primary/30 sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {item.name}
                    </h3>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                  <p className="mt-4 font-display text-lg font-semibold text-primary">
                    {formatPrice(item.price)}
                  </p>
                </div>
                <div className="flex items-end">
                  <Button
                    type="button"
                    size="icon"
                    className="size-11 rounded-full transition-transform group-hover:rotate-90"
                    onClick={() => onAdd(item)}
                    aria-label={`Add ${item.name} to order`}
                  >
                    <Plus className="size-5" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-3xl border border-dashed bg-card px-6 py-16 text-center">
            <h3 className="font-display text-2xl font-semibold">No dishes found</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Try a different search, or browse our guest favorites instead.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-6 rounded-full"
              onClick={() => {
                onQueryChange("");
                onCategoryChange("Popular");
              }}
            >
              Show popular dishes
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
