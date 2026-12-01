import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { services, SITE, whatsappHref } from "@/lib/content";
import { PageHero } from "@/components/site/shell";

export const Route = createFileRoute("/consult")({
  head: () => ({
    meta: [
      { title: "Consult Papa Zulu" },
      {
        name: "description",
        content:
          "Book Papa Zulu on WhatsApp, phone, or email. Confidential. Adults 18+. Tell him the situation in your own words and he will name the working.",
      },
    ],
  }),
  component: ConsultPage,
});

function ConsultPage() {
  const [name, setName] = useState("");
  const [service, setService] = useState("Not sure");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || note.trim().length < 8) {
      setError("Add your name and a few honest sentences. He cannot read a blank form.");
      return;
    }
    setError("");
    const message = `I NEED ASSISTANCE PAPA ZULU\nName: ${name.trim()}\nService: ${service}\n${note.trim()}`;
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <PageHero
        kicker="Consult"
        title="Tell him what actually happened."
        lede="Every piece of information you give Papa Zulu stays confidential. This form opens WhatsApp with your words already written, so you are not starting from a blank chat."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12">
        <form onSubmit={submit} className="space-y-4 md:col-span-7" noValidate>
          <Field label="Your name">
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              className={inputClass}
              required
            />
          </Field>
          <Field label="Closest service">
            <select value={service} onChange={(event) => setService(event.target.value)} className={inputClass}>
              <option>Not sure</option>
              {services.map((item) => (
                <option key={item.slug}>{item.title}</option>
              ))}
            </select>
          </Field>
          <Field label="The situation">
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={6}
              className={`${inputClass} h-auto py-3`}
              placeholder="Who is involved, how long, and what you want to change."
            />
          </Field>
          {error ? <p className="text-sm text-gold">{error}</p> : null}
          <button type="submit" className="inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium text-ink">
            Continue on WhatsApp
          </button>
          <p className="text-xs leading-5 text-clay">
            Adults only. By sending, you confirm you are 18 or older. Do not include anyone’s private
            documents you would not say aloud.
          </p>
        </form>
        <aside className="space-y-4 border border-line p-5 md:col-span-5">
          <p className="text-xs tracking-[0.22em] text-gold uppercase">Direct lines</p>
          <a href={SITE.phoneHref} className="font-display block text-3xl hover:text-gold">
            {SITE.phoneDisplay}
          </a>
          <a href={whatsappHref()} className="font-display block text-3xl hover:text-gold">
            WhatsApp {SITE.whatsappDisplay}
          </a>
          <a href={`mailto:${SITE.email}`} className="block text-sm text-ivory-dim hover:text-gold">
            {SITE.email}
          </a>
          <p className="text-sm leading-6 text-clay">
            If a profile messages you with his face and a different number, close it. That is the scam the
            old homepage was trying to shout about.
          </p>
        </aside>
      </div>
    </main>
  );
}

const inputClass =
  "h-12 w-full border border-line bg-ink px-3 text-sm text-ivory outline-none focus:border-gold";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs tracking-[0.18em] text-gold uppercase">{label}</span>
      {children}
    </label>
  );
}
