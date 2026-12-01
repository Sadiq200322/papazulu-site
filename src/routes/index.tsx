import { createFileRoute, Link } from "@tanstack/react-router";
import { faqs, services, shipments, SITE, steps, testimonies, videos, whatsappHref } from "@/lib/content";
import { JsonLd } from "@/components/site/shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Papa Zulu · Love Spells, Protection, Rings & Cleansing" },
      {
        name: "description",
        content:
          "Papa Zulu is a spiritualist for love spells, lost lovers, magic rings, protection, cleansing, and prosperity. Every ritual is on video call. Adults 18+. Refund if no result.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const shots: Record<string, { src: string; alt: string }> = {
    "love-spell": { src: "/media/p1.jpg", alt: "Carved metal stamp held over a ritual table" },
    "bring-back-lost-lover": { src: "/media/p3.jpg", alt: "Altar photograph from a Papa Zulu ritual" },
    "magic-rings": { src: "/media/p5.jpg", alt: "Altar photograph from a Papa Zulu ritual" },
    cleansing: { src: "/media/p6.jpg", alt: "Altar photograph from a Papa Zulu ritual" },
    protection: { src: "/media/p8.jpg", alt: "Altar photograph from a Papa Zulu ritual" },
    "court-case": { src: "/media/p12.jpg", alt: "Altar photograph from a Papa Zulu ritual" },
  };
  const featured = ["love-spell", "bring-back-lost-lover", "magic-rings", "cleansing", "protection", "court-case"]
    .map((slug) => {
      const service = services.find((item) => item.slug === slug);
      const shot = shots[slug];
      return service && shot ? { service, shot } : undefined;
    })
    .filter((item) => item !== undefined);
  const noted = testimonies.filter((note) => note.shot);
  const homeShip = ["/media/ship1.jpg", "/media/ship4.jpg", "/media/ship2.jpg", "/media/ship8.jpg"]
    .map((src) => shipments.find((item) => item.src === src))
    .filter((item) => item !== undefined);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: "Papa Zulu",
        description:
          "Spiritualist offering love, protection, cleansing, prosperity, and matter-settling rituals on video call.",
        url: "https://greatpapazulu.com/",
        telephone: "+44-7307-377449",
        email: SITE.email,
        image: "https://greatpapazulu.com/wp-content/uploads/2025/02/cropped-log-1.jpg",
        areaServed: "Worldwide",
        founder: { "@type": "Person", name: "Papa Zulu" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <main>
      <JsonLd data={schema} />
      <section className="relative isolate flex min-h-[calc(100svh-6.75rem)] overflow-hidden border-b border-line">
        <img
          src="/media/p2.jpg"
          alt="Candlelit ritual altar with feathers, bowls, money, and printed photographs"
          className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-black/25" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-4 pt-8 pb-24 md:pb-8">
          <div className="max-w-xl bg-ink/80 p-5 sm:p-6">
            <h1 className="font-display text-4xl leading-[1.05] text-ivory md:text-6xl">The work happens on this table.</h1>
            <p className="mt-4 text-lg leading-8 text-ivory">
              Love, a lover who left, a ring that ships, a court date, a house that feels wrong. Papa Zulu does
              the ritual on a video call. If nothing shows in two to three days, the fee comes back.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappHref()} className="inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium text-ink">
                Speak to Papa Zulu
              </a>
              <Link
                to="/services"
                className="inline-flex min-h-11 items-center border border-ivory/40 px-5 text-sm text-ivory"
              >
                See the services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Video call", "You watch the ritual. No anonymous voice note."],
            ["2–3 days", "His stated window before a result should reflect."],
            ["Refund", "If there is no result, the fee comes back."],
            ["18+ only", "He does not work for or about minors."],
          ].map(([title, text]) => (
            <li key={title} className="border-b border-line px-4 py-6 sm:border-r last:sm:border-r-0 lg:border-b-0">
              <p className="font-display text-3xl text-gold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-clay">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.28em] text-gold uppercase">The practice</p>
            <h2 className="font-display mt-2 text-4xl md:text-5xl">Choose the working that matches the wound.</h2>
          </div>
          <Link to="/services" className="hidden text-sm text-gold hover:text-gold-2 md:inline">
            All services
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ service, shot }) => (
            <li key={service.slug}>
              <Link to="/services/$slug" params={{ slug: service.slug }} className="group block h-full border border-line bg-panel">
                <img src={shot.src} alt={shot.alt} className="aspect-[16/9] w-full object-cover" />
                <div className="p-4">
                  <p className="text-xs text-gold">{service.category}</p>
                  <h3 className="font-display mt-2 text-3xl group-hover:text-gold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-clay">{service.lede}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-ink-2">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.28em] text-gold uppercase">See the work</p>
            <h2 className="font-display mt-2 text-4xl md:text-5xl">Named by the working, not by a date.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ivory-dim">
              Love spell, court case, cleansing, money ring. Sixteen recordings, one player, arrows to move
              between them.
            </p>
            <Link
              to="/ritual-videos"
              className="mt-6 inline-flex min-h-11 items-center border border-gold px-5 text-sm text-gold"
            >
              Open the video theater
            </Link>
          </div>
          <ol className="divide-y divide-line border border-line">
            {videos.slice(0, 5).map((video, index) => (
              <li key={video.id}>
                <Link to="/ritual-videos" className="flex items-center justify-between gap-4 px-4 py-4 hover:bg-panel">
                  <span className="font-display text-2xl text-gold tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-sm">{video.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-4xl md:text-5xl">How a session goes.</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="border-t border-gold pt-4">
              <p className="font-display text-4xl text-gold">{step.n}</p>
              <h3 className="mt-2 text-lg">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-clay">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl md:text-5xl">Shipped. Not promised in a caption.</h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-clay">
                Rings photographed on the flyer, then the waybill. This is the parcel, not a caption.
              </p>
            </div>
            <Link to="/shipments" className="text-sm text-gold">
              All parcels
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {homeShip.map((item) => (
              <li key={item.src} className="border border-line bg-ink">
                <img src={item.src} alt={item.alt} className="aspect-[4/3] w-full object-cover object-center" />
                <p className="border-t border-line px-3 py-2 text-xs text-clay">{item.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-4xl md:text-5xl">Clients, in their own chats.</h2>
            <Link to="/testimonies" className="text-sm text-gold">
              All notes
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {noted.map((note) => (
              <li key={note.name} className="border border-line bg-panel">
                {note.shot ? (
                  <img
                    src={note.shot}
                    alt={note.shotAlt ?? ""}
                    className="h-[460px] w-full bg-black object-contain object-top"
                  />
                ) : null}
                <div className="p-4">
                  <p className="text-xs text-gold">{note.topic}</p>
                  <blockquote className="mt-2 text-sm leading-6 text-ivory">“{note.quote}”</blockquote>
                  <p className="mt-3 text-sm text-clay">
                    {note.name}
                    <span className="block text-xs">{note.place}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-4xl">Before you write.</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <div key={faq.q} className="grid gap-2 py-5 md:grid-cols-12">
              <dt className="font-display text-2xl md:col-span-5">{faq.q}</dt>
              <dd className="text-sm leading-7 text-ivory-dim md:col-span-7">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-4xl">Not sure which working.</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-clay">
              Say what happened. Papa Zulu will tell you if it is love, a cleansing, or something that should
              not be a spell at all.
            </p>
          </div>
          <Link to="/consult" className="inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium text-ink">
            Book a consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
