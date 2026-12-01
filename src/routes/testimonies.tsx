import { createFileRoute, Link } from "@tanstack/react-router";
import { testimonies } from "@/lib/content";
import { PageHero, JsonLd } from "@/components/site/shell";

export const Route = createFileRoute("/testimonies")({
  head: () => ({
    meta: [
      { title: "Client Notes · Papa Zulu" },
      {
        name: "description",
        content:
          "Notes from Papa Zulu’s clients in the United States, Canada, and Grenada: lost lovers, cleansing, binding, and life after divorce.",
      },
    ],
  }),
  component: TestimoniesPage,
});

function TestimoniesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Papa Zulu",
    review: testimonies.map((note) => ({
      "@type": "Review",
      reviewBody: note.quote,
      author: { "@type": "Person", name: note.name },
      itemReviewed: { "@type": "Service", name: note.topic },
    })),
  };

  return (
    <main>
      <JsonLd data={schema} />
      <PageHero
        kicker="Clients"
        title="Don’t take only his word."
        lede="These are the notes published on the original site, cleaned up for reading. Places are as the clients gave them. A testimonial is a story, not a guarantee — the guarantee he offers is the refund."
      />
      <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-2">
        {testimonies.map((note) => (
          <li key={note.name} className="border border-line">
            {note.shot ? (
              <img
                src={note.shot}
                alt={note.shotAlt ?? ""}
                className="max-h-[640px] w-full bg-black object-contain object-top"
              />
            ) : null}
            <div className="p-6">
              <p className="text-xs text-gold">{note.topic}</p>
              <blockquote className="mt-4 text-lg leading-7">“{note.quote}”</blockquote>
              <footer className="mt-6 text-sm text-clay">
                <span className="text-ivory">{note.name}</span>
                <span className="mt-1 block">{note.place}</span>
              </footer>
            </div>
          </li>
        ))}
      </ul>
      <p className="mx-auto max-w-6xl px-4 pb-14 text-sm text-clay">
        Ready to add your own outcome? <Link to="/consult" className="text-gold">Start a consultation.</Link>
      </p>
    </main>
  );
}
