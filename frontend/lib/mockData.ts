export type Song = {
  id: string;
  title: string;
  artist: string;
  plays: string;
  price: string;
  duration: string;
};

export const trendingSongs: Song[] = [
  { id: "1",  title: "Midnight Avenue",          artist: "Daisy Holland",  plays: "2.4M", price: "in sub",       duration: "3:42" },
  { id: "2",  title: "Carolina Lights",          artist: "Marcus Bell",    plays: "1.9M", price: "in sub",       duration: "4:15" },
  { id: "3",  title: "Paper Heart",              artist: "Zoe Cardinal",   plays: "1.7M", price: "free",         duration: "2:58" },
  { id: "4",  title: "Brooklyn Static",          artist: "Theo Mendez",    plays: "1.5M", price: "2.50 susd",    duration: "3:21" },
  { id: "5",  title: "Sunset Boulevard Demo",    artist: "Hayden Wells",   plays: "1.4M", price: "in sub",       duration: "4:02" },
  { id: "6",  title: "Iron & Honey",             artist: "Iris Caldwell",  plays: "1.2M", price: "in sub",       duration: "3:50" },
  { id: "7",  title: "Last Stop Memphis",        artist: "Quincy Drew",    plays: "1.1M", price: "in sub",       duration: "3:33" },
  { id: "8",  title: "Glass Highway",            artist: "Lena Park",      plays: "984K", price: "3.00 susd",    duration: "4:48" },
  { id: "9",  title: "Saturday Lover",           artist: "Beau Whitaker",  plays: "892K", price: "free",         duration: "2:45" },
  { id: "10", title: "Hometown Ghost",           artist: "Sage Riviera",   plays: "846K", price: "in sub",       duration: "3:11" },
  { id: "11", title: "Fluorescent Skin",         artist: "Otis Greene",    plays: "778K", price: "in sub",       duration: "4:24" },
  { id: "12", title: "Tennessee Phone Call",     artist: "Maddie Rourke",  plays: "712K", price: "2.00 susd",    duration: "3:58" },
  { id: "13", title: "Desert Mouth",             artist: "Cyrus Lane",     plays: "654K", price: "in sub",       duration: "3:29" },
  { id: "14", title: "Saint Bernard Blues",      artist: "Polly Hartman",  plays: "612K", price: "free",         duration: "5:02" },
  { id: "15", title: "Florida Water",            artist: "Kai Booker",     plays: "578K", price: "in sub",       duration: "3:14" },
  { id: "16", title: "Linoleum Dream",           artist: "Roxie Tanaka",   plays: "534K", price: "in sub",       duration: "4:11" },
  { id: "17", title: "Backseat Cathedral",       artist: "Jude Marlow",    plays: "498K", price: "4.00 susd",    duration: "3:47" },
  { id: "18", title: "Cigarette Sky",            artist: "Etta Pierce",    plays: "461K", price: "in sub",       duration: "3:22" },
  { id: "19", title: "Detroit Slow",             artist: "Wes Calloway",   plays: "423K", price: "in sub",       duration: "4:36" },
  { id: "20", title: "Magnolia Knife",           artist: "Tess Beaumont",  plays: "388K", price: "free",         duration: "2:51" },
];

export const dashboardSongs = [
  { title: "Midnight Avenue",          streams: "412,883", earned: "1,651.53", priceModel: "in subscription", date: "2026-03-18", status: "live"  },
  { title: "Avenue B Sessions",        streams: "289,541", earned: "1,158.16", priceModel: "in subscription", date: "2026-02-04", status: "live"  },
  { title: "Hometown Ghost",           streams: "204,116", earned: "816.46",   priceModel: "in subscription", date: "2026-01-22", status: "live"  },
  { title: "Paper Heart",              streams: "188,902", earned: "0.00",     priceModel: "free",            date: "2025-12-09", status: "live"  },
  { title: "Saturday Lover",           streams: "156,028", earned: "624.11",   priceModel: "in subscription", date: "2025-11-18", status: "live"  },
  { title: "Glass Highway (own)",      streams: "98,734",  earned: "2,962.02", priceModel: "3.00 to own",     date: "2025-10-30", status: "live"  },
  { title: "Backseat Cathedral (own)", streams: "62,401",  earned: "2,496.04", priceModel: "4.00 to own",     date: "2025-09-14", status: "live"  },
  { title: "Cigarette Sky (unfinished)", streams: "0",     earned: "0.00",     priceModel: "in subscription", date: "2026-04-28", status: "draft" },
];

export const recentPayouts = [
  { date: "2026-05-01", amount: "1,204.88 SUSD", status: "confirmed" },
  { date: "2026-04-24", amount: "987.32 SUSD",   status: "confirmed" },
  { date: "2026-04-17", amount: "1,055.40 SUSD", status: "confirmed" },
  { date: "2026-04-10", amount: "832.17 SUSD",   status: "confirmed" },
  { date: "2026-04-03", amount: "1,109.62 SUSD", status: "confirmed" },
];

export type Artist = {
  handle: string;
  name: string;
  genre: string;
  monthlyListeners: string;
  songCount: number;
  city: string;
  earned: string;
  subscriptionPrice: string;
};

export const mockArtists: Artist[] = [
  { handle: "daisy-holland",  name: "Daisy Holland",   genre: "indie folk",  monthlyListeners: "1.4M",  songCount: 12, city: "Brooklyn, NY",     earned: "248,902 SUSD", subscriptionPrice: "4.00 SUSD/mo" },
  { handle: "marcus-bell",    name: "Marcus Bell",     genre: "soul",        monthlyListeners: "986K",  songCount: 9,  city: "Memphis, TN",      earned: "192,441 SUSD", subscriptionPrice: "3.50 SUSD/mo" },
  { handle: "zoe-cardinal",   name: "Zoe Cardinal",    genre: "alt pop",     monthlyListeners: "874K",  songCount: 15, city: "Portland, OR",     earned: "164,778 SUSD", subscriptionPrice: "5.00 SUSD/mo" },
  { handle: "theo-mendez",    name: "Theo Mendez",     genre: "hip hop",     monthlyListeners: "1.1M",  songCount: 8,  city: "Brooklyn, NY",     earned: "221,003 SUSD", subscriptionPrice: "4.00 SUSD/mo" },
  { handle: "hayden-wells",   name: "Hayden Wells",    genre: "country",     monthlyListeners: "642K",  songCount: 11, city: "Nashville, TN",    earned: "118,330 SUSD", subscriptionPrice: "2.50 SUSD/mo" },
  { handle: "iris-caldwell",  name: "Iris Caldwell",   genre: "r&b",         monthlyListeners: "759K",  songCount: 7,  city: "Atlanta, GA",      earned: "152,287 SUSD", subscriptionPrice: "3.00 SUSD/mo" },
  { handle: "quincy-drew",    name: "Quincy Drew",     genre: "americana",   monthlyListeners: "488K",  songCount: 10, city: "Asheville, NC",    earned: "92,604 SUSD",  subscriptionPrice: "2.00 SUSD/mo" },
  { handle: "lena-park",      name: "Lena Park",       genre: "electronic",  monthlyListeners: "1.2M",  songCount: 6,  city: "Los Angeles, CA",  earned: "238,919 SUSD", subscriptionPrice: "5.00 SUSD/mo" },
  { handle: "beau-whitaker",  name: "Beau Whitaker",   genre: "rock",        monthlyListeners: "534K",  songCount: 14, city: "Austin, TX",       earned: "104,562 SUSD", subscriptionPrice: "3.00 SUSD/mo" },
  { handle: "sage-riviera",   name: "Sage Riviera",    genre: "jazz",        monthlyListeners: "412K",  songCount: 13, city: "New Orleans, LA",  earned: "78,841 SUSD",  subscriptionPrice: "2.50 SUSD/mo" },
];
