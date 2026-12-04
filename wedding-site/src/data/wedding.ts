/**
 * All invitation content lives here (dummy data).
 * Edit names, dates, venues and copy in this one file.
 */

export const couple = {
  groom: "Nayan",
  bride: "Gopi",
  hashtag: "#NayanKiGopi",
  weddingDay: "Tuesday, 2nd February 2027",
  weddingDayShort: "02 · 02 · 2027",
  festivities: "Festivities begin Monday, 1 February",
};

export const families = {
  invocation: "॥ श्री गणेशाय नमः ॥",
  title: "The Makadiya & Changela Families",
  brideParents: "Mr. & Mrs. Sample Makadiya",
  groomParents: "Mr. & Mrs. Demo Changela",
  aside: "(Dummy names, real shagun expected.)",
};

export const people = [
  {
    key: "groom",
    role: "The Groom",
    name: "Nayan",
    letter: "N",
    bio: "Professional overthinker, part-time DJ critic, officially retiring from bachelorhood (pending Gopi's final terms & conditions).",
  },
  {
    key: "bride",
    role: "The Bride",
    name: "Gopi",
    letter: "G",
    bio: 'The calm mastermind who remembers every date, outfit and guest list while Nayan asks "Wait, what time is that?"',
  },
] as const;

export const story = [
  {
    act: "ACT I",
    icon: "coffee",
    title: "The first chai",
    text: "Nayan ordered a complicated oat-milk latte. Gopi ordered masala chai and judged him silently. Love was born.",
  },
  {
    act: "ACT II",
    icon: "gem",
    title: 'The "surprise" yes',
    text: "He rehearsed a four-minute speech, forgot all of it, and just held out the ring. She already had her manicure done.",
  },
  {
    act: "ACT III",
    icon: "party",
    title: "Wedding prep mode",
    text: "Forty-two spreadsheets later, Gopi picked the mandap flowers and Nayan perfected the Baraat playlist.",
  },
] as const;

export type WeddingEvent = {
  slug: string;
  time: string;
  day: string;
  title: string;
  sub: string;
  venue: string;
  note: string;
  dress: string;
  swatches: string[];
  start: string;
  end: string;
};

export const events: WeddingEvent[] = [
  {
    slug: "haldi",
    time: "10:00 am",
    day: "Mon · 01 Feb",
    title: "Haldi",
    sub: "& Yellow Alert",
    venue: "Sunshine Courtyard, Dummy Bagh",
    note: "Wear yellow. Turmeric stains are temporary, embarrassingly candid photos are forever.",
    dress: "Sunshine yellows",
    swatches: ["#F4C430", "#FFD966", "#FFF1C1"],
    start: "2027-02-01T10:00:00+05:30",
    end: "2027-02-01T13:00:00+05:30",
  },
  {
    slug: "mehendi",
    time: "3:00 pm",
    day: "Mon · 01 Feb",
    title: "Mehendi",
    sub: "& Henna Gossip Hour",
    venue: "Sunshine Courtyard, Dummy Bagh",
    note: "The darker the mehendi, the deeper the love, or so every aunty will tell you.",
    dress: "Greens & florals",
    swatches: ["#8FA287", "#C7D3B8", "#F2DCD3"],
    start: "2027-02-01T15:00:00+05:30",
    end: "2027-02-01T18:00:00+05:30",
  },
  {
    slug: "sangeet",
    time: "7:30 pm",
    day: "Mon · 01 Feb",
    title: "Sangeet",
    sub: "& Unsolicited Dance Moves",
    venue: "Royal Mirage Lawn, Dummy Nagar",
    note: "Even if you don't know the steps, full confidence is mandatory.",
    dress: "Sparkle & sequins",
    swatches: ["#2B3A55", "#D4AF37", "#F3E3C3"],
    start: "2027-02-01T19:30:00+05:30",
    end: "2027-02-01T23:30:00+05:30",
  },
  {
    slug: "wedding",
    time: "10:30 am",
    day: "Tue · 02 Feb",
    title: "Wedding Ceremony",
    sub: "Baraat, Band Baaja & the Big 'I Do'",
    venue: "Grand Lotus Palace, Dummy City",
    note: "Baraatis, hydrate early so you survive till the mandap. Pheras begin at 12:30 pm, Indian Standard Time (roughly).",
    dress: "Traditional jewel tones",
    swatches: ["#9C2F3F", "#C9A35E", "#FBF6EE"],
    start: "2027-02-02T10:30:00+05:30",
    end: "2027-02-02T15:00:00+05:30",
  },
  {
    slug: "reception",
    time: "7:30 pm",
    day: "Tue · 02 Feb",
    title: "Dinner & Reception",
    sub: "Grand Feast & Happily Ever After",
    venue: "Starlight Banquet Hall, Dummy City",
    note: "Came for the couple, stayed for the dessert counter.",
    dress: "Black tie, desi swag",
    swatches: ["#2B231C", "#B8924A", "#FFFDF9"],
    start: "2027-02-02T19:30:00+05:30",
    end: "2027-02-02T23:59:00+05:30",
  },
];

export const venue = {
  name: "Grand Lotus Palace",
  city: "Dummy City",
  date: "Tuesday, 2nd February 2027",
  time: "10:30 am onwards",
  mapQuery: "Grand Lotus Palace, Dummy City",
};

export const travel = [
  {
    icon: "plane",
    title: "Getting there",
    text: "Fly into Dummy International Airport, about 35 minutes from the venue. Dummy City Junction is the closest railway station.",
    tag: "Airport pickups on request",
  },
  {
    icon: "hotel",
    title: "Where to stay",
    text: "We've reserved rooms at The Dummy Grand, a short walk from the palace. Mention the code below when you book.",
    tag: "Code · NAYANGOPI",
  },
  {
    icon: "bus",
    title: "Getting around",
    text: "Shuttles run between the hotel and every venue, every 30 minutes, all weekend. No one gets left behind at the chaat counter.",
    tag: "Every 30 min",
  },
  {
    icon: "sun",
    title: "February weather",
    text: "Expect pleasant days around 24°C and cool evenings near 14°C. Bring a shawl for the Sangeet and comfortable shoes for the Baraat.",
    tag: "Pack a shawl",
  },
] as const;

export const guideRules = [
  "Never arrive empty-handed. Blessings and shagun both count.",
  "Pace yourself at the chaat counter before the main feast.",
  "If the dhol drops, you dance. No exceptions.",
];

export type Wish = { name: string; text: string; isNew?: boolean };
export const initialWishes: Wish[] = [
  {
    name: "Auntie Meena",
    text: "May your love be as endless as the dessert counter. Nayan, please learn one dance step.",
  },
  {
    name: "Rohan (best man)",
    text: "I have the speech ready. It is eleven minutes long. You're welcome.",
  },
  { name: "Dadi", text: "Jeete raho, khush raho. And Gopi, keep him on time." },
  {
    name: "College gang",
    text: "From canteen chai to the mandap. We called it in 2019!",
  },
  {
    name: "Priya",
    text: "Wishing you a lifetime of inside jokes and shared playlists.",
  },
  {
    name: "Uncle Suresh",
    text: "Marriage is simple: say 'yes dear' and enjoy the food.",
  },
];
