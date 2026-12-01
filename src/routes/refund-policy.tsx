import { createFileRoute } from "@tanstack/react-router";
import { SITE, whatsappHref } from "@/lib/content";
import { PageHero } from "@/components/site/shell";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund Policy · Papa Zulu" },
      {
        name: "description",
        content:
          "Papa Zulu’s refund: if the working does not produce a result, the fee is returned. Rituals are on video call. Adults only. Beware of impersonators.",
      },
    ],
  }),
  component: RefundPage,
});

function RefundPage() {
  return (
    <main>
      <PageHero
        kicker="Refund policy"
        title="If it does not reflect, the money returns."
        lede="That is the promise printed on the original site, stated here without the shouting. It applies to his work — not to a stranger who copied the videos."
      />
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-12 text-base leading-7 text-ivory-dim">
        <p>
          Papa Zulu offers workings he describes as safe and effective, done on a video call, with results he
          says show within two to three days. If there is no result, he refunds the fee.
        </p>
        <h2 className="font-display text-4xl text-ivory">How to ask</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Write on the same WhatsApp or email you booked with: {SITE.whatsappDisplay} or {SITE.email}.</li>
          <li>Name the service, the date of the video call, and what did not change.</li>
          <li>Give him the window he stated — two to three days — before you call it a failure.</li>
        </ol>
        <p>
          Refunds are not offered for a case he refused, for a client under 18, or for payments sent to an
          impersonator. If the number was not {SITE.phoneDisplay} or the WhatsApp above, it was not him, and
          he cannot return money he never received.
        </p>
        <p>
          A refund is not an admission about medicine, a court, or a bank. Those systems have their own
          rules. This policy covers the spiritual fee only.
        </p>
        <a href={whatsappHref("I NEED ASSISTANCE PAPA ZULU — refund")} className="inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium text-ink">
          Write about a refund
        </a>
      </div>
    </main>
  );
}
