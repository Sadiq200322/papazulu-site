import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE, nav, whatsappHref } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-screen bg-ink text-ivory">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="border-b border-line bg-ink-2">
        <p className="mx-auto max-w-6xl px-4 py-2 text-center text-xs leading-5 text-clay sm:text-sm">
          <span className="sm:hidden">
            Official only
            <br />
            Calls and WhatsApp {SITE.phoneDisplay}
            <br />
            {SITE.email}
          </span>
          <span className="hidden sm:inline">
            Official only · Calls and WhatsApp {SITE.phoneDisplay} · {SITE.email}
          </span>
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center">
            <img
              src="/media/brand.jpg"
              alt="Papazulu, a great spiritualist"
              className="h-12 w-auto max-w-[220px] object-contain sm:h-14 sm:max-w-[280px]"
            />
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "font-menu text-sm uppercase text-ivory-dim hover:text-ivory",
                  pathname === item.to && "text-gold",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={whatsappHref()}
            className="hidden bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold-2 md:inline-flex"
          >
            WhatsApp Papa Zulu
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ivory md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line bg-ink px-4 py-4 md:hidden" aria-label="Mobile">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="font-menu flex min-h-11 items-center border-b border-line text-lg uppercase text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={whatsappHref()} className="mt-4 flex min-h-11 items-center justify-center bg-gold text-ink">
                  WhatsApp Papa Zulu
                </a>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
      <div id="content">{children}</div>
      <footer className="border-t border-line bg-ink-2">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/media/brand.jpg" alt="" className="h-16 w-auto max-w-xs object-contain" />
            <p className="mt-3 max-w-sm text-sm leading-6 text-clay">{SITE.officialNote}</p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.22em] text-gold uppercase">Visit</p>
            <ul className="mt-3 space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-ivory-dim hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/shipments" className="text-ivory-dim hover:text-ivory">
                  Shipments
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-ivory-dim hover:text-ivory">
                  Refund policy
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.22em] text-gold uppercase">Contact</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a className="text-ivory hover:text-gold" href={SITE.phoneHref}>
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a className="text-ivory hover:text-gold" href={whatsappHref()}>
                  WhatsApp {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a className="text-ivory hover:text-gold" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-5 text-clay">
              Adults 18+ only. Every consultation stays confidential. Spiritual work is not medical, legal, or
              financial advice.
            </p>
          </div>
        </div>
        <div className="border-t border-line px-4 py-4 pb-20 text-center text-xs text-clay md:pb-4">
          © {new Date().getFullYear()} Papa Zulu. All rights reserved.
        </div>
      </footer>
      <a
        href={whatsappHref()}
        className="fixed right-4 bottom-4 z-40 flex h-12 items-center bg-gold px-4 text-sm font-medium text-ink shadow-lg md:hidden"
      >
        WhatsApp
      </a>
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <p className="text-xs tracking-[0.28em] text-gold uppercase">{kicker}</p>
        <h1 className="font-display mt-3 max-w-3xl text-5xl leading-none text-ivory md:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-ivory-dim md:text-lg">{lede}</p>
      </div>
    </header>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
