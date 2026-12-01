import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getService, relatedServices, SITE, whatsappHref } from "@/lib/content";
import { JsonLd } from "@/components/site/shell";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.service.title} · Papa Zulu` : "Service · Papa Zulu" },
      {
        name: "description",
        content: loaderData?.service.description ?? "A spiritual service by Papa Zulu.",
      },
    ],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const related = relatedServices(service.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.category,
    description: service.description,
    provider: {
      "@type": "Person",
      name: "Papa Zulu",
      telephone: "+44-7307-377449",
      email: SITE.email,
    },
    areaServed: "Worldwide",
  };

  return (
    <main>
      <JsonLd data={schema} />
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-7">
          <p className="text-xs tracking-[0.28em] text-gold uppercase">
            <Link to="/services" className="hover:text-gold-2">
              Services
            </Link>
            <span className="text-clay"> / {service.category}</span>
          </p>
          <h1 className="font-display mt-3 text-5xl leading-none md:text-7xl">{service.title}</h1>
          <p className="mt-5 text-lg leading-8 text-ivory-dim">{service.lede}</p>
          <div className="mt-8 space-y-5 text-base leading-7 text-ivory-dim">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            {[
              "Performed on a private video call",
              "Results stated within 2–3 days",
              "Refund if there is no result",
              "Adults 18 and over only",
            ].map((item) => (
              <li key={item} className="border border-line px-3 py-3 text-ivory">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref(`I NEED ASSISTANCE PAPA ZULU — ${service.title}`)}
              className="inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium text-ink"
            >
              Ask about {service.title}
            </a>
            <Link to="/consult" className="inline-flex min-h-11 items-center border border-line px-5 text-sm">
              Consult form
            </Link>
          </div>
        </div>
        <aside className="md:col-span-5">
          <img src={service.image} alt={service.imageAlt} className="aspect-[4/5] w-full border border-line object-cover" />
          <div className="mt-4 border border-line p-4">
            <p className="text-xs tracking-[0.22em] text-gold uppercase">Also consider</p>
            <ul className="mt-3 divide-y divide-line">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link to="/services/$slug" params={{ slug: item.slug }} className="block py-3 hover:text-gold">
                    <span className="font-display block text-2xl">{item.title}</span>
                    <span className="text-xs text-clay">{item.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </article>
    </main>
  );
}
