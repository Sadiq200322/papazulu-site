import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { categories, services, type Category } from "@/lib/content";
import { PageHero } from "@/components/site/shell";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Spiritual Services · Papa Zulu" },
      {
        name: "description",
        content:
          "All of Papa Zulu’s services: love spells, lost lovers, rings, wallets, cleansing, protection, black magic removal, court cases, and land disputes. Video call.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return services.filter((service) => {
      const inCategory = category === "All" || service.category === category;
      const inText =
        needle.length === 0 ||
        `${service.title} ${service.lede} ${service.category}`.toLowerCase().includes(needle);
      return inCategory && inText;
    });
  }, [query, category]);

  return (
    <main>
      <PageHero
        kicker="Services"
        title="Every working, named properly."
        lede="The old menu repeated the same keyword string on every page. Here each service has its own explanation, so you can choose before you pay."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="block w-full md:max-w-sm">
            <span className="sr-only">Search services</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search love, rings, court…"
              className="h-12 w-full border border-line bg-ink px-3 text-sm text-ivory outline-none placeholder:text-clay focus:border-gold"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by kind">
            {(["All", ...categories] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn(
                  "min-h-11 border px-3 text-sm",
                  category === item ? "border-gold bg-gold text-ink" : "border-line text-ivory-dim",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-xs tracking-[0.16em] text-clay uppercase">{visible.length} services</p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {visible.map((service, index) => (
            <li key={service.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="grid items-center gap-3 py-5 md:grid-cols-12 md:gap-6"
              >
                <span className="font-display text-2xl text-gold tabular-nums md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="md:col-span-4">
                  <span className="font-display block text-3xl text-ivory">{service.title}</span>
                  <span className="text-[10px] tracking-[0.2em] text-gold uppercase">{service.category}</span>
                </span>
                <span className="text-sm leading-6 text-clay md:col-span-6">{service.lede}</span>
                <span className="text-sm text-gold md:col-span-1 md:text-right">Open</span>
              </Link>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? (
          <p className="py-10 text-sm text-clay">Nothing matches. Clear the search or write Papa Zulu with the story instead.</p>
        ) : null}
      </div>
    </main>
  );
}
