/**
 * Every detail shown on the invitation lives here.
 * Edit this file to personalise the party — no component changes needed.
 */

export type Photo = {
  src: string;
  alt: string;
  /** Short game-style label shown under the photo. */
  caption?: string;
};

/** A parent's social media account guests can message to confirm. */
export type Social = {
  platform: "facebook" | "messenger" | "instagram" | "tiktok";
  /** Name shown on the button, e.g. the parent's profile name. */
  name: string;
  url: string;
};

/** One item on the wishlist, shown as a shop along the town road. */
export type Wish = {
  shop: string;
  item: string;
  description: string;
  icon: "lego" | "clay" | "car" | "gift";
  accent: "brick" | "sky" | "grass" | "gold" | "grape";
};

export const party = {
  /**
   * Let search engines list the invitation. Off by default because the page
   * shows a child's photos and the party address. Link previews in chat apps
   * work either way.
   */
  allowSearchIndexing: false,
  celebrant: "Aden",
  /**
   * Invited guests. Each name gets a personal link (/invite/<name>) that
   * greets them in the hero. Add or remove names here;
   * the host page at /guests lists every link ready to copy or share.
   */
  guests: [
    "Ninang Wendy",
    "Ninang Jinlea",
    "Ninang Patt",
    "Ninang Danica",
    "Ninang Jobi",
    "Ninang Joyce",
    "Ninong Martin",
    "Ninong RC",
    "Ninong Alec & Fam",
    "Ninang Geriza & Ninong Bien",
    "Lolo Edong & Fam",
    "Tita Jelly & Fam",
    "Tito Rhudie & Fam",
    "Tita Jhona",
    "Tita Gin",
    "Tita Vero",
    "Sir Ed",
    "Sir Thudz",
    "Tito Kim",
    "Tito Arjay & Fam",
    "Tito David",
    "Tito Jason & Shane",
    "Tito Ralph",
  ],
  age: 7,
  /** Portrait shown in the hero "player card". Files live in /public/album. */
  photo: { src: "/album/2.jpeg", alt: "Aden smiling in his varsity jacket" },
  gallery: [
    { src: "/album/1.jpeg", alt: "Aden hugging a gift box at a café", caption: "Gift Unlocked" },
    { src: "/album/5.jpeg", alt: "Aden standing in a bright pink doorway", caption: "Pink Portal" },
    { src: "/album/3.jpeg", alt: "Aden sitting on a railing under a big blue sky", caption: "Sky Explorer" },
    { src: "/album/4.jpeg", alt: "Aden smiling at a restaurant table", caption: "Snack Break" },
    { src: "/album/6.jpeg", alt: "Aden reading on an airplane", caption: "Frequent Flyer" },
    { src: "/album/7.jpeg", alt: "Aden beside a car with a big pink bow", caption: "New Ride" },
  ] satisfies Photo[],
  /** Start and end, in ISO 8601 with a timezone offset. */
  startsAt: "2026-12-31T12:00:00+08:00",
  /** "Onwards" has no set end; this is only used for the calendar entry. */
  endsAt: "2026-12-31T19:00:00+08:00",
  dateLabel: "Thursday, December 31, 2026",
  timeLabel: "12:00 PM onwards",
  venue: "Milagrosa Happiness Resort",
  address: "Penabatan, Pulilan, Bulacan",
  mapUrl: "https://maps.app.goo.gl/PXig3kKAQRQgShZN6",
  dressCode: "Dress up as your dream town role",
  rsvpBy: "December 28, 2026",
  host: {
    name: "Aden's family",
    /**
     * Who RSVPs go to on Messenger: a Facebook username or numeric profile ID
     * (the number at the end of your chat link). Opens m.me/<this>.
     */
    messengerId: "7240622026060482",
    /** Guests message one of these to confirm. Add one entry per parent or platform. */
    socials: [
      { platform: "facebook", name: "Aden's Parents", url: "https://www.facebook.com/messages/e2ee/t/7240622026060482" },
    ] satisfies Social[],
  },
  /** Add, remove or reorder wishes here; the section updates itself. */
  wishlist: [
    {
      shop: "Brick Shop",
      item: "LEGO Sets",
      description: "Any LEGO set: city builds, vehicles or a big bucket of bricks.",
      icon: "lego",
      accent: "brick",
    },
    {
      shop: "Art Corner",
      item: "Clay Dough",
      description: "Colourful modelling clay or dough sets, with tools and moulds.",
      icon: "clay",
      accent: "grape",
    },
    {
      shop: "Car Dealer",
      item: "Toy Cars",
      description: "Die-cast cars, remote-control cars or a race track set.",
      icon: "car",
      accent: "sky",
    },
    {
      shop: "Mystery Store",
      item: "Surprise Me!",
      description: "Anything fun works. Coming to the party is the best gift of all!",
      icon: "gift",
      accent: "gold",
    },
  ] satisfies Wish[],
} as const;

export type Party = typeof party;

export function ordinal(n: number): string {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (suffixes[(v - 20) % 10] ?? suffixes[v] ?? suffixes[0]);
}

/** Formats an ISO date as the compact UTC stamp Google Calendar expects. */
function toCalendarStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

export function googleCalendarUrl(p: Party): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${p.celebrant}'s ${ordinal(p.age)} Birthday Party`,
    dates: `${toCalendarStamp(p.startsAt)}/${toCalendarStamp(p.endsAt)}`,
    location: `${p.venue}, ${p.address}`,
    details: `Dress code: ${p.dressCode}. Please RSVP by ${p.rsvpBy}.`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
