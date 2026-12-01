import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE, shipments, whatsappHref } from "@/lib/content";
import { PageHero } from "@/components/site/shell";

export const Route = createFileRoute("/shipments")({
  head: () => ({
    meta: [
      { title: "Shipments · Papa Zulu" },
      {
        name: "description",
        content:
          "How Papa Zulu ships magic rings and wallets. Send a correct name, address, and contact. Rituals themselves are on video call, not in a box.",
      },
    ],
  }),
  component: ShipmentsPage,
});

function ShipmentsPage() {
  return (
    <main>
      <PageHero
        kicker="Shipments"
        title="Objects travel. The ritual does not."
        lede="Rings and the magic wallet are prepared on a video call and then posted. A wrong address is how both scammers and lost parcels happen. Read this before you pay for anything physical."
      />
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {shipments.map((item) => (
            <li key={item.src}>
              <img src={item.src} alt={item.alt} className="aspect-[4/3] w-full border border-line object-cover object-center" />
              <p className="mt-2 text-xs text-clay">{item.caption}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12">
        <div className="space-y-5 text-base leading-7 text-ivory-dim md:col-span-7">
          <p>
            Papa Zulu’s warning stands: people use his photos and videos to pretend they are him. A shipping
            request from any number other than {SITE.phoneDisplay} or WhatsApp {SITE.whatsappDisplay} is not
            his.
          </p>
          <p>
            The ritual is never “in the mail.” You watch it. What may follow in a parcel is the ring or the
            wallet that was worked on during that call. Results, he says, reflect within two to three days,
            and the money is refunded if they do not.
          </p>
          <h2 className="font-display pt-2 text-4xl text-ivory">What he needs</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Full name as it should appear on the label</li>
            <li>Street address, city, and country — no nicknames, no “send it to my cousin” without a real line</li>
            <li>A phone number that answers, in case the courier does</li>
            <li>Which object: love ring, money ring, or magic wallet</li>
          </ul>
          <p>
            Spiritual services that are only a video call — love, cleansing, court, protection — do not need
            an address. Do not send one unless he asks.
          </p>
          <a
            href={whatsappHref("I NEED ASSISTANCE PAPA ZULU — shipment details")}
            className="inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium text-ink"
          >
            Send shipping details
          </a>
        </div>
        <aside className="border border-line p-5 md:col-span-5">
          <p className="text-xs tracking-[0.22em] text-gold uppercase">Ships as an object</p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link to="/services/$slug" params={{ slug: "magic-rings" }} className="font-display text-3xl hover:text-gold">
                Magic rings
              </Link>
            </li>
            <li>
              <Link to="/services/$slug" params={{ slug: "magic-wallet" }} className="font-display text-3xl hover:text-gold">
                Magic wallet
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-sm leading-6 text-clay">
            Refund terms live on the <Link to="/refund-policy" className="text-gold">refund policy</Link> page.
          </p>
        </aside>
      </div>
    </main>
  );
}
