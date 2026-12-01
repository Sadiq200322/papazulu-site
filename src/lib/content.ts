export const SITE = {
  name: "Papa Zulu",
  mark: "PAPA ZULU",
  tagline: "A great spiritualist",
  phoneDisplay: "+44 7307 377449",
  phoneHref: "tel:+447307377449",
  whatsappDisplay: "+44 7307 377449",
  whatsappNumber: "447307377449",
  email: "papazulu@gmail.com",
  officialNote:
    "Beware of people using Papa Zulu’s name, photos, and videos. The only lines are the phone, WhatsApp, and email on this site.",
} as const;

export function whatsappHref(message = "I NEED ASSISTANCE PAPA ZULU") {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type Category = "Love" | "Prosperity" | "Protection" | "Matters";

export type Service = {
  slug: string;
  title: string;
  category: Category;
  lede: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  description: string;
};

const IMG = {
  weave: { src: "/media/hero-weave.jpg", alt: "Close view of red and green fiber being worked by hand" },
  logo: { src: "/media/logo.jpg", alt: "Papa Zulu mark: hands working ritual fiber" },
  stamp: { src: "/media/p1.jpg", alt: "A carved metal stamp held over a ritual table" },
  ring: { src: "/media/ring.jpg", alt: "Candles arranged around a red heart on a wooden table" },
  cleanse: { src: "/media/cleanse.jpg", alt: "Smoke rising from a bound herb bundle during a cleansing" },
} as const;

export const services: Service[] = [
  {
    slug: "love-spell",
    title: "Love Spells",
    category: "Love",
    lede: "Private love workings for people who want a bond clarified, mended, or begun.",
    image: IMG.ring.src,
    imageAlt: IMG.ring.alt,
    description:
      "Love spells by Papa Zulu, performed with you on a private video call. Adults 18 and over. He promises a result in two to three days or a refund.",
    paragraphs: [
      "Love does not arrive in one shape. Some situations need a slow binding of intention. Others are simple and should start moving without a cupboard full of herbs. Papa Zulu reads the case first, then chooses the working — not a copied script from the internet.",
      "He does not blend this with fear tactics. You tell him what is true: who the person is, how long you have known them, and what you actually want. The session is on video so you see the work, and so no one can pretend to be him with a stolen photograph.",
      "If the case is a marriage, a third person, or a partner who has gone silent, look at the more specific services. A general love spell is the right start when the feeling is still intact and you need it steadied.",
    ],
  },
  {
    slug: "bring-back-lost-lover",
    title: "Bring Back a Lost Lover",
    category: "Love",
    lede: "For a separation that still hurts, when you want that person to turn back toward you.",
    image: IMG.stamp.src,
    imageAlt: IMG.stamp.alt,
    description:
      "Bring-back-lost-lover work with Papa Zulu on video call. For adults. He states the working begins to reflect within two to three days, with a refund if it does not.",
    paragraphs: [
      "Losing someone you still love can split ordinary days in half. Papa Zulu’s bring-back work is for that specific wound: a lover who left, went quiet, or was pulled into another bond.",
      "On the current practice, a straightforward case can be paired with a forgive-and-forget working. If the person is married, he treats that as a heavier casting and says so before you pay — not after.",
      "You stay on the video call for the ritual. He does not ask you to perform a dangerous rite at home, and he does not promise a millionaire ending. He promises the lover’s situation turns, on his stated timeline, or the money comes back.",
    ],
  },
  {
    slug: "love-attraction",
    title: "Love Attraction",
    category: "Love",
    lede: "A drawing-in working. It opens attention. It is not the same thing as a love spell.",
    image: IMG.weave.src,
    imageAlt: IMG.weave.alt,
    description:
      "Adult attraction workings by Papa Zulu. Meant to draw a person closer. Distinct from a full love spell. Video call only, 18+.",
    paragraphs: [
      "Some people do not want to wait and see whether a meeting becomes anything. An attraction working is the narrower tool: it is meant to draw a specific adult toward you, romantically or physically.",
      "Papa Zulu is plain about the limit, and this page keeps it. Attraction can open the door. It does not guarantee the person falls in love, stays, or leaves someone else. If that is what you need, the love spell or the bring-back service is the honest choice.",
      "This is for adults only. He will not take a case involving anyone under 18, and he performs the work on a video call so you are not handed a shopping list of materials and left alone.",
    ],
  },
  {
    slug: "obsession-spell",
    title: "Devotion Spell",
    category: "Love",
    lede: "When a partner’s attention has drifted and you want it gathered back onto the bond.",
    image: IMG.logo.src,
    imageAlt: IMG.logo.alt,
    description:
      "Papa Zulu’s devotion working for a partner whose attention has wandered. Adults only. Performed on video call, with his refund promise.",
    paragraphs: [
      "On the old site this was called an obsession spell. The work is the same practice: a strong love working for the moment a partner is looking elsewhere, or has gone weeks without really seeing you.",
      "It is not a toy and it is not something to copy from a forum. Papa Zulu handles it himself, on video, after you describe what changed. The aim he states is simple — their mind returns to you, and the love has a chance to stand up again.",
      "If what you actually need is for cheating to stop, or for a marriage to be protected, use those services. This one is about attention and devotion, for adults who are already in the story.",
    ],
  },
  {
    slug: "same-sex-love",
    title: "Same-Sex Love",
    category: "Love",
    lede: "Love workings for gay and lesbian relationships, with no ceiling placed on who love is for.",
    image: IMG.ring.src,
    imageAlt: IMG.ring.alt,
    description:
      "Same-sex love spells by Papa Zulu for gay and lesbian clients: new love, a stronger bond, or a relationship in trouble. Video call, adults only.",
    paragraphs: [
      "Papa Zulu’s position is that love does not have a permitted shape. These workings are for same-sex couples and for a person who wants a same-sex love to begin, deepen, or survive a rough season.",
      "The session is private. You do not have to translate your life into someone else’s vocabulary. Tell him whether this is a new person, a partner you are fighting to keep, or a bond that went cold.",
      "As with every service here, the ritual is on a video call, the stated window is two to three days, and a refund applies if there is no result. Adults only.",
    ],
  },
  {
    slug: "marriage-commitment",
    title: "Marriage & Commitment",
    category: "Love",
    lede: "For a love you intend to keep, and to shield from whatever is trying to split it.",
    image: IMG.stamp.src,
    imageAlt: IMG.stamp.alt,
    description:
      "Marriage and commitment spells with Papa Zulu, to steady a lasting bond and protect it. Video-call ritual, refund if no result.",
    paragraphs: [
      "Plenty of people love deeply and still cannot get a clear commitment back. This working is for the client who is ready, and who wants the relationship held — not vaguely hoped for.",
      "Papa Zulu uses it to steady a couple against outside pressure: family interference, a third person, or a fear of marriage that is not the same thing as a lack of love.",
      "It is a video-call ritual. If the case is a divorce you need, that is a different service. If the case is a partner who keeps leaving, say that at the start so he does not sell you the wrong working.",
    ],
  },
  {
    slug: "stop-cheating",
    title: "Stop Cheating",
    category: "Love",
    lede: "A faithfulness working when a third person, or the fear of one, is eating the relationship.",
    image: IMG.cleanse.src,
    imageAlt: IMG.cleanse.alt,
    description:
      "Faithfulness spell by Papa Zulu to address cheating and outside temptation. Performed on video call for adults, with a stated refund policy.",
    paragraphs: [
      "Papa Zulu treats faithfulness as its own working, not a footnote on a love spell. Clients come when a partner is involved with someone else, or when suspicion has become the whole climate of the house.",
      "He times the ritual to the aim. Banishing a third person is not the same operation as drawing a partner closer. You do not have to know moon phases. That is his job on the call.",
      "The result he describes from past clients is a change in behavior — calls returning, the affair losing its grip — inside his usual two-to-three-day window, or the fee is refunded.",
    ],
  },
  {
    slug: "divorce-spell",
    title: "Divorce Spell",
    category: "Love",
    lede: "For a marriage that is harming you or someone you are responsible for, and needs to end cleanly.",
    image: IMG.weave.src,
    imageAlt: IMG.weave.alt,
    description:
      "Divorce workings by Papa Zulu for adults who need a harmful marriage to end, followed by peace rather than ruin. Video call.",
    paragraphs: [
      "Papa Zulu is explicit that a divorce spell is sometimes the kind thing. A marriage can injure a person, or a child, or a sibling standing next to it. The working is meant to bring the marriage to an end without adding fresh harm.",
      "His practice is to follow the separation with a love and success working so the person is not left in the wreckage. That sequence is part of the service, not an upsell invented on this page.",
      "This is not for punishing an ex. If you want a partner to stay, choose the commitment or bring-back service instead. If you are unsure, book a consultation and say so.",
    ],
  },
  {
    slug: "magic-rings",
    title: "Magic Rings",
    category: "Prosperity",
    lede: "Two rings: one for love, one for money. Papa Zulu says the effect shows in about two days.",
    image: IMG.ring.src,
    imageAlt: IMG.ring.alt,
    description:
      "Papa Zulu’s love ring and money ring. Shipped after a video-call working. He states results in about two days, with a refund policy.",
    paragraphs: [
      "The ring is the object people ask for when they want something they can wear, not only a ritual they remember. There are two: the Love Magic Ring and the Magic Money Ring.",
      "The spell is still performed on a video call. The ring is prepared and shipped. A correct name, address, and contact are required — packages sent to a guess do not come back, and impersonators love a confused address.",
      "Papa Zulu’s claim for this item is direct: the ring’s work shows in about two days. If it does not, his refund policy applies. Read the shipment page before you pay for any physical item.",
    ],
  },
  {
    slug: "magic-wallet",
    title: "Magic Wallet",
    category: "Prosperity",
    lede: "A carried object for money work, aimed at counsel, support, and an easier road to provision.",
    image: IMG.stamp.src,
    imageAlt: IMG.stamp.alt,
    description:
      "The Magic Wallet from Papa Zulu: a shipped spiritual object for prosperity, prepared on a video call. Refund policy applies.",
    paragraphs: [
      "The Magic Wallet is for clients who want a physical ally in money matters — fame, fortune, and day-to-day provision, in the language Papa Zulu uses — rather than a one-time spoken rite.",
      "He describes it as a way to reach ancestral help for financial counsel and support. It is prepared in ritual on video, then shipped. You must send a real address.",
      "No working here is a lottery ticket. His own financial teaching is that spells open doors and loosen a stuck mind about money. The wallet belongs to that idea.",
    ],
  },
  {
    slug: "financial-issues",
    title: "Financial Path",
    category: "Prosperity",
    lede: "Work aimed at blocked income, a harsh mind about money, and doors that should already be open.",
    image: IMG.logo.src,
    imageAlt: IMG.logo.alt,
    description:
      "Financial spell work with Papa Zulu for blocked income and a harsh relationship with money. Video call. Not a promise of sudden riches.",
    paragraphs: [
      "Papa Zulu does not sell the fantasy that a million dollars falls out of the sky. He says effective money work takes the easier road: doors open, effort lands, and the beliefs that keep a person broke start to loosen.",
      "Clients bring the real story — debt, a business that stalled, a fear that wealth is evil or that poverty is a test they must endure. The ritual is on video. You are not left with a candle and a wish.",
      "If the need is a company rather than a personal purse, use the business boost. If you want an object you can carry, ask about the money ring or the magic wallet.",
    ],
  },
  {
    slug: "business-boost",
    title: "Business Boost",
    category: "Prosperity",
    lede: "For sales, new clients, and a company that needs obstacles moved out of the road.",
    image: IMG.weave.src,
    imageAlt: IMG.weave.alt,
    description:
      "Business boosting spells by Papa Zulu for sales, clients, and stuck companies. Performed on video call, with his refund promise.",
    paragraphs: [
      "A business boost is Papa Zulu’s working for owners who need trade to move: more sales, clients who actually arrive, and a path through a season that has been all obstruction.",
      "He also frames it as a sharpening of instinct, so decisions in the shop or the company are less blind. It is not a substitute for doing the work. It is the spiritual side of clearing the road.",
      "Tell him what the business is, where it is stuck, and what “better” would look like in plain numbers or plain days. The ritual is on the call.",
    ],
  },
  {
    slug: "promotion",
    title: "Promotion",
    category: "Prosperity",
    lede: "Personal advancement — a post, a title, a reputation — distinct from boosting a whole company.",
    image: IMG.cleanse.src,
    imageAlt: IMG.cleanse.alt,
    description:
      "Promotion workings by Papa Zulu for career advancement and personal standing. Video-call ritual for adults, refund if no result.",
    paragraphs: [
      "The old homepage listed promotion beside business spells and then never gave it a page. This is that page. It is for a person, not a storefront: a job, a rank, a name that should be taken seriously.",
      "Papa Zulu treats it as a focused prosperity working. You name the post or the recognition you are after, and who stands in the way if someone does. He does the ritual on video.",
      "If the problem is the whole business failing, choose Business Boost. If the problem is your own chair at the table, start here.",
    ],
  },
  {
    slug: "cleansing",
    title: "Cleansing",
    category: "Protection",
    lede: "Smoke, herbs, and a proper ritual to lift the residue of fights, bad luck, and heavy rooms.",
    image: IMG.cleanse.src,
    imageAlt: IMG.cleanse.alt,
    description:
      "Spiritual cleansing with Papa Zulu to clear negative energy from a person or a place. Video call. Herbs and smoke, not a DIY list.",
    paragraphs: [
      "Cleansing is the work people postpone while they argue with the feeling that a room, a run of luck, or a body has gone wrong. Papa Zulu treats it as foundational, not decorative.",
      "Smoke purification is the form most people know. He does not force white sage on a client who does not want it. Other herbs do the same job in his practice, and he chooses them.",
      "A cleansing is often the right first step before love or money work, especially if the client feels watched, tired, or stuck for no ordinary reason. It is done on video.",
    ],
  },
  {
    slug: "protection",
    title: "Protection",
    category: "Protection",
    lede: "A shield for a person, a home, a child in your care, or a journey that does not feel safe.",
    image: IMG.logo.src,
    imageAlt: IMG.logo.alt,
    description:
      "Protection rituals by Papa Zulu for person, home, and travel. Performed on a private video call. Adults book; minors are never clients.",
    paragraphs: [
      "Protection is one of the services named in every old title tag and missing as its own page. It is the working for when you need a cover: a person who wishes you ill, a house that does not feel like yours, a trip you dread.",
      "Papa Zulu performs it on video. You describe who or what you want kept out. He does not ask you to bind a spirit by yourself.",
      "If you believe a specific working was thrown at you, the black-magic removal page is the closer fit. Protection is the shield. Removal is the cleaning of something already in the house.",
    ],
  },
  {
    slug: "black-magic-removal",
    title: "Black Magic Removal",
    category: "Protection",
    lede: "For clients who believe a working was placed on them, their health, their love, or their money.",
    image: IMG.stamp.src,
    imageAlt: IMG.stamp.alt,
    description:
      "Black magic removal with Papa Zulu. A video-call cleansing for clients who believe a harmful working was placed on them. 18+.",
    paragraphs: [
      "People write to Papa Zulu convinced that a rival, an ex, or a relative paid for something to sit on their life. Removal is the service for that belief: identify it, lift it, and close with protection so the same road is not open tomorrow.",
      "He does not publish a counter-spell for you to attempt. The session is on video, in his hands. If the feeling is only heaviness and bad luck, a plain cleansing may be enough — he will say so.",
      "This page is not medical care. If you are ill, see a doctor as well. Spiritual removal is what he offers; it does not replace a clinic.",
    ],
  },
  {
    slug: "binding-spell",
    title: "Binding Spell",
    category: "Protection",
    lede: "To hold a person or a spirit so they cannot harm you, someone you love, or themselves.",
    image: IMG.weave.src,
    imageAlt: IMG.weave.alt,
    description:
      "Binding work by Papa Zulu to stop a person or spirit from doing harm. Handled by him on video, not as a home experiment.",
    paragraphs: [
      "A binding, in Papa Zulu’s practice, is a holding. It is used so a person or a spirit cannot injure you, someone else, or themselves. It is a restraint, not a toy and not a love charm.",
      "He warns, and this page repeats it, that spirits tend to tie back to the caster. That is why he will not hand you the method. If a binding is warranted, he does it, and he has a plan for what happens after.",
      "Clients have described relationship bindings used when a spouse would not stop straying. Say clearly if the aim is protection from harm or faithfulness. They are not the same job.",
    ],
  },
  {
    slug: "voodoo",
    title: "Voodoo Workings",
    category: "Protection",
    lede: "The tradition behind much of the practice: video-call ritual, not a costume and not a curse menu.",
    image: IMG.logo.src,
    imageAlt: IMG.logo.alt,
    description:
      "Voodoo ritual work with Papa Zulu, done on video call for love, protection, cleansing, and prosperity. Adults only. No DIY curse list.",
    paragraphs: [
      "Voodoo is named in the old site title and then left unexplained. Papa Zulu’s practice sits in that stream of ancestral ritual: objects, photographs, candles, herbs, and a working done while you watch.",
      "This is not a catalog of curses and it is not a kit. If you need love, money, cleansing, protection, or a matter settled, pick that service. The voodoo page exists so the word on the old homepage finally has a home, and so you know the ritual is his.",
      "Anyone selling “Papa Zulu voodoo” from another number is using his videos. Use the WhatsApp and the phone printed here.",
    ],
  },
  {
    slug: "court-case",
    title: "Court Case",
    category: "Matters",
    lede: "A justice working for a case, a hearing, or a charge the client says they should not be carrying.",
    image: IMG.stamp.src,
    imageAlt: IMG.stamp.alt,
    description:
      "Court-case spiritual work by Papa Zulu for hearings and legal trouble. A video-call justice ritual. Not a replacement for a lawyer.",
    paragraphs: [
      "Papa Zulu offers a justice working for people standing in front of a court: a case that feels stacked, a charge they say is not theirs, a hearing that will not move.",
      "Traditional court workings use the names involved, sweetness asked of the judge, and oils associated with a fair hearing. You do not assemble that jar. He does, on the video call, after you tell him the truth of the case.",
      "Hire a lawyer if you need one. This service is spiritual. It is not legal advice, and it is not a promise that a sentence disappears. His claim is the same as the rest of the site: a result on his timeline, or a refund.",
    ],
  },
  {
    slug: "land-disputes",
    title: "Land Disputes",
    category: "Matters",
    lede: "Family land, a grabbed plot, or a court fight over ground that should already be settled.",
    image: IMG.weave.src,
    imageAlt: IMG.weave.alt,
    description:
      "Land dispute workings with Papa Zulu for family property and court fights over land. Video call, worldwide clients.",
    paragraphs: [
      "Land fights break families. Papa Zulu’s page for this began as a story of siblings and acres that a firstborn would not share, and a court that never finished the argument. The service is for that kind of knot.",
      "He says he can work to stop someone taking land, and to support a client who wants a just share when the matter is already before a court. Contact him with the place, the people, and where the case sits.",
      "This is not a survey and not a bribe. It is a ritual on video. If papers and lawyers are required where you live, keep them. The spiritual work sits beside that, not instead of a title deed.",
    ],
  },
  {
    slug: "lost-items",
    title: "Lost Items & Debts",
    category: "Matters",
    lede: "For property, people, or money that vanished — stolen, misplaced, or simply never paid.",
    image: IMG.cleanse.src,
    imageAlt: IMG.cleanse.alt,
    description:
      "Papa Zulu works to recover lost or stolen items and unpaid debts. Tell him what is missing. The ritual is on video call.",
    paragraphs: [
      "Clients ask Papa Zulu to recover what left: a lost object, a stolen good, a person who disappeared from reach, or money someone refuses to pay back.",
      "The old page published a home spell and told the reader to burn a slip of paper. This remake does not. If you want the work done, you book him. He uses herbs and the ritual on a video call, and you describe the item in detail.",
      "Have the name of the thing, when it went, and who may be holding it if you know. That is the brief. Shipping details are not required unless a prepared object is part of your case.",
    ],
  },
  {
    slug: "reckoning",
    title: "Reckoning",
    category: "Matters",
    lede: "For a betrayal you want answered. Papa Zulu’s own limit: no real harm to the other person.",
    image: IMG.logo.src,
    imageAlt: IMG.logo.alt,
    description:
      "Papa Zulu’s reckoning working for adults who want a betrayal answered. His condition: it must not cause real harm. Video call only.",
    paragraphs: [
      "The old site called this a revenge spell and described curses. This page keeps the service and drops the dare. Some clients come after cheating, theft, or a public humiliation and want the situation to turn back on the person who caused it.",
      "Papa Zulu’s own condition, copied here on purpose: use it only if you are certain it will not cause your foes any real harm. He will not teach you a rite, and this site will not print one. If you are in danger, contact local authorities. If you want to be covered rather than to strike back, start with protection or removal.",
      "Adults only. The session is a video call. His refund promise is the same as every other service: a result in two to three days, or the money is returned.",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function relatedServices(slug: string, count = 3) {
  const current = getService(slug);
  if (!current) return services.slice(0, count);
  const same = services.filter((service) => service.category === current.category && service.slug !== slug);
  const rest = services.filter((service) => service.category !== current.category && service.slug !== slug);
  return [...same, ...rest].slice(0, count);
}

export const categories: Category[] = ["Love", "Prosperity", "Protection", "Matters"];

export type VideoItem = {
  id: string;
  title: string;
  src: string;
};

const MEDIA = "https://greatpapazulu.com/wp-content/uploads";

export const videos: VideoItem[] = [
  { id: "love-spell", title: "Love spell", src: `${MEDIA}/2025/02/VID-20181116-WA0002.mp4` },
  { id: "lost-lover", title: "Bring back lost lover", src: `${MEDIA}/2025/02/VID_20210520_223704.mp4` },
  { id: "court", title: "Court case ritual", src: `${MEDIA}/2025/02/VID_20211217_222254.mp4` },
  { id: "money-ring", title: "Money ring ritual", src: `${MEDIA}/2025/02/VID_20220112_231954.mp4` },
  { id: "cleansing", title: "Cleansing ritual", src: `${MEDIA}/2025/02/VID_20220115_011322.mp4` },
  { id: "protection", title: "Protection ritual", src: `${MEDIA}/2025/02/VID_20220122_003330.mp4` },
  { id: "binding", title: "Binding ritual", src: `${MEDIA}/2025/02/VID-20220327-WA0004.mp4` },
  { id: "stop-cheating", title: "Stop cheating ritual", src: `${MEDIA}/2025/02/VID-20220617-WA0025.mp4` },
  { id: "marriage", title: "Marriage commitment", src: `${MEDIA}/2025/02/VID-20231221-WA0018.mp4` },
  { id: "removal", title: "Black magic removal", src: `${MEDIA}/2025/02/VID_20240419_084943.mp4` },
  { id: "business", title: "Business boost ritual", src: `${MEDIA}/2025/02/VID-20241107-WA0013.mp4` },
  { id: "financial", title: "Financial ritual", src: `${MEDIA}/2025/03/WhatsApp-Video-2025-02-20-at-17.34.57_239b9754.mp4` },
  { id: "wallet", title: "Magic wallet ritual", src: `${MEDIA}/2025/03/WhatsApp-Video-2025-02-20-at-18.01.05_faaedd3d.mp4` },
  { id: "devotion", title: "Devotion spell", src: `${MEDIA}/2025/03/WhatsApp-Video-2025-02-20-at-19.29.55_e88eeaef.mp4` },
  { id: "land", title: "Land dispute ritual", src: `${MEDIA}/2025/03/WhatsApp-Video-2025-02-20-at-20.29.19_cbddb69d.mp4` },
  { id: "attraction", title: "Love attraction", src: `${MEDIA}/2025/03/WhatsApp-Video-2025-02-20-at-20.50.27_4aeed31e.mp4` },
];

export const shipments = [
  { src: "/media/ship1.jpg", alt: "Black ring with a blue stone on a yellow DHL flyer", caption: "Blue-stone ring on a DHL flyer" },
  { src: "/media/ship2.jpg", alt: "Beaded bracelet laid on a yellow DHL flyer", caption: "Beaded bracelet on a DHL flyer" },
  { src: "/media/ship3.jpg", alt: "Sealed yellow DHL flyer on a desk", caption: "Sealed DHL flyer" },
  { src: "/media/ship4.jpg", alt: "Red stone ring in a black box on a yellow DHL flyer", caption: "Red-stone ring, boxed for DHL" },
  { src: "/media/ship5.jpg", alt: "Hand holding an open box with a red stone ring in front of a DHL sign", caption: "Ring held up to the DHL sign" },
  { src: "/media/ship6.jpg", alt: "Closed black ring box on a red surface in front of a DHL wall", caption: "Closed box, DHL wall behind" },
  { src: "/media/ship7.jpg", alt: "Open box with a red stone ring on a red surface in front of a DHL wall", caption: "Same ring open, DHL wall behind" },
  { src: "/media/ship8.jpg", alt: "DHL Express waybill for a parcel to Grenville, Saint Andrews, Grenada", caption: "Waybill to Grenville, Grenada" },
];

export type PhotoItem = {
  src: string;
  alt: string;
  caption: string;
};

export const photos: PhotoItem[] = [
  { src: "/media/p1.jpg", alt: "Hand holding a carved metal stamp on a wooden spatula", caption: "Stamp prepared for a working" },
  { src: "/media/hero-weave.jpg", alt: "Hands working red and green ritual fiber", caption: "Fiber work at the table" },
  { src: "/media/p3.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Altar archive" },
  { src: "/media/p5.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p6.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p7.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p8.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p9.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p12.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p13.jpg", alt: "Ritual photograph from Papa Zulu’s altar archive", caption: "Session still" },
  { src: "/media/p2.jpg", alt: "Candlelit altar with bowls, money, and printed photographs", caption: "Evening altar" },
  { src: "/media/p4.jpg", alt: "Red-lit shrine with candles, carved panel, and printed portraits", caption: "Shrine with portraits" },
  { src: "/media/p10.jpg", alt: "Intense altar photograph from a Papa Zulu ritual", caption: "A harder working" },
  { src: "/media/p11.jpg", alt: "Candlelit altar with shells, a blade, and printed photographs", caption: "Candles, shells, and papers" },
  { src: "/media/cleanse.jpg", alt: "Smoke rising from a bound bundle of herbs", caption: "Cleansing smoke" },
  { src: "/media/ring.jpg", alt: "Candles set around a red heart", caption: "Love-working lights" },
];

export type Testimony = {
  quote: string;
  name: string;
  place: string;
  topic: string;
  shot?: string;
  shotAlt?: string;
};

export const testimonies: Testimony[] = [
  {
    quote:
      "I will always be appreciative of your patience, politeness, and assistance. As you promised, the discomfort in my neck went away, and I no longer sense the negative energy surrounding me. You are the greatest.",
    name: "Mark Wells",
    place: "California, United States",
    topic: "Cleansing",
    shot: "/media/proof1.jpg",
    shotAlt: "WhatsApp conversation with Mark Wells",
  },
  {
    quote:
      "After all the spellcasters I had previously attempted, you were my last hope, and you fulfilled your promise. Last week, my wife wrote me a very heartfelt letter. She wants to return to live with me and the children. I truly feel as though I am alive again.",
    name: "Stuart Ahmed",
    place: "Ontario, Canada",
    topic: "Lost lover",
  },
  {
    quote:
      "A friend told me long-distance casting was possible. I did not believe her until I wrote. In two days, my ex-boyfriend was back in my life.",
    name: "Chery Taylor",
    place: "Brooklyn, United States",
    topic: "Bring back",
  },
  {
    quote:
      "His reading was accurate, and it gave me something to stand on when I was low. The binding steadied us, and my ex’s attitude changed. He started calling constantly about 72 hours after the work was set.",
    name: "Alicia Smith",
    place: "United States",
    topic: "Binding",
    shot: "/media/client-alicia.jpg",
    shotAlt: "WhatsApp conversation with Alicia Smith",
  },
  {
    quote:
      "Following a hard divorce, I felt lost. Papa Zulu’s rituals helped me find some quiet again. It was a walk from heartache toward feeling like a person.",
    name: "Louis K.",
    place: "Toronto, Canada",
    topic: "After divorce",
    shot: "/media/client-jkl.jpg",
    shotAlt: "WhatsApp conversation with Louis Kelvin",
  },
  {
    quote:
      "I am glad we did this together. Over the weekend he finally changed how he was with me. I had read every warning about spell casters online, and I am glad this was the name I tried.",
    name: "Samantha Claire",
    place: "St. George, Grenada",
    topic: "Love",
    shot: "/media/client-samantha.jpg",
    shotAlt: "WhatsApp conversation with Samantha",
  },
];

export const faqs = [
  {
    q: "Are the rituals in person?",
    a: "No. Papa Zulu performs every ritual on a video call, so you see the work and so a stranger with his photos cannot imitate the session.",
  },
  {
    q: "How fast does he say results show?",
    a: "He states that results reflect within two to three days. The money ring is described as about two days. If there is no result, his policy is to refund.",
  },
  {
    q: "Who can book?",
    a: "Adults only. He does not take clients under 18, and he does not do workings aimed at minors.",
  },
  {
    q: "What if someone else is using his videos?",
    a: "That warning is the first line of the old site for a reason. Use only +44 7307 377449 for calls and WhatsApp, and papazulu@gmail.com. The old US numbers are no longer his.",
  },
  {
    q: "Do rings and wallets ship?",
    a: "Yes. He needs a correct name, address, and contact. A wrong address is how packages disappear. Read the shipment page before ordering an object.",
  },
  {
    q: "Is this medical, legal, or financial advice?",
    a: "No. Court work does not replace a lawyer. Cleansing does not replace a doctor. Money work is not a promise that cash falls out of the sky.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Write the truth",
    text: "WhatsApp or the consult form. Name the service if you know it. If you do not, describe the problem in plain words.",
  },
  {
    n: "02",
    title: "Video call",
    text: "The ritual happens on the call. You are not mailed a spell to attempt, and you are not asked to trust a voice note from a stranger.",
  },
  {
    n: "03",
    title: "Two to three days",
    text: "That is his stated window. If nothing reflects, the refund policy is the contract, not a slogan buried in a footer.",
  },
];

export const nav = [
  { to: "/services", label: "Services" },
  { to: "/ritual-videos", label: "Videos" },
  { to: "/ritual-photos", label: "Photos" },
  { to: "/testimonies", label: "Clients" },
  { to: "/consult", label: "Consult" },
] as const;
