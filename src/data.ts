import { Sermon, SermonSeries, ChurchEvent, Ministry, LeadershipMember, CoreValue } from "./types";

export const MOTTO = "Revealing Jesus, Experiencing His Fullness Until Christ is Formed in Men";

export const SERMON_SERIES: SermonSeries[] = [
  {
    id: "formation",
    name: "Christ Formed in You",
    description: "A deep systematic look into Galatians 4:19 and the biological formation of structural spiritual posture.",
    thumbnail: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "pneumatikos",
    name: "Pneumatikos",
    description: "Activating spiritual intelligence, understanding spiritual gifts, and operating under the Kaduna revival atmosphere.",
    thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "pleroo-stat",
    name: "The Fullness (Pleroo) Stature",
    description: "Reaching beyond empty religious rituals to touch the dynamic measure and full heritage of Jesus Christ.",
    thumbnail: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop"
  }
];

export const SERMONS: Sermon[] = [
  {
    id: "sermon-1",
    title: "CONSTRUCTING THE INNER MAN: The Law of Formation",
    speaker: "Pastor Joshua Caleb",
    date: "May 24, 2026",
    series: "Christ Formed in You",
    duration: "1h 12m",
    scripture: "Galatians 4:19, Ephesians 3:16",
    videoUrl: "M7lc1UVf-VE", // Embed friendly YouTube source
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop",
    category: "Teaching",
    description: "In this broadcast, Pastor Joshua unpacks how Christ is organically formed in a believer. Much like physical DNA, the word of God serves as a codeset that requires consistent submission to formulate Christ's exact character and authority in our daily decisions."
  },
  {
    id: "sermon-2",
    title: "TERRITORIAL ALTARS & KADUNA REVIVAL FIRE",
    speaker: "Pastor Joshua Caleb",
    date: "May 17, 2026",
    series: "Pneumatikos",
    duration: "58m",
    scripture: "Leviticus 6:13, Acts 1:8",
    videoUrl: "M7lc1UVf-VE",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop",
    category: "Special Services",
    description: "A catalytic session focusing on the territorial responsibility of northern youth. Discover how prayer altars act as literal gatehouses keeping the direct revelation of Jesus alive in Kaduna and across Nigeria."
  },
  {
    id: "sermon-3",
    title: "EXPERIENCING HIS ENTIRETY: No More Half Measures",
    speaker: "Sophia Bala (Worship Director)",
    date: "May 10, 2026",
    series: "The Fullness (Pleroo) Stature",
    duration: "45m",
    scripture: "Colossians 2:9-10",
    videoUrl: "M7lc1UVf-VE",
    thumbnail: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop",
    category: "Worship",
    description: "Spiritual depth requires hunger. Sophia explores how sound, surrender, and spiritual worship open dimensions where the fullness of God becomes a tangible, daily reality."
  },
  {
    id: "sermon-4",
    title: "THE SOUND OF THE UNCOMPROMISING GEN Z",
    speaker: "Pastor Joshua Caleb",
    date: "May 3, 2026",
    series: "Pneumatikos",
    duration: "1h 05m",
    scripture: "Daniel 1:8, 1 Timothy 4:12",
    videoUrl: "M7lc1UVf-VE",
    thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
    category: "Youth",
    description: "The culture commands compromise, but there is a remnant forming in Kaduna. This message is a direct rallying call for young change-makers, entrepreneurs, and creatives looking to deploy Kingdom energy in high-stress spaces."
  },
  {
    id: "sermon-5",
    title: "THE BIOLOGY OF SUPERNATURAL VISITATION",
    speaker: "Pastor Joshua Caleb",
    date: "April 26, 2026",
    series: "Christ Formed in You",
    duration: "1h 22m",
    scripture: "John 3:8, Romans 12:1-2",
    videoUrl: "M7lc1UVf-VE",
    thumbnail: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=600&auto=format&fit=crop",
    category: "Teaching",
    description: "Demystifying spiritual visitations. God does not bypass your human mind; He renews and optimizes it for spiritual communication. A critical teaching on high-octane focus and mental purity."
  }
];

export const EVENTS: ChurchEvent[] = [
  {
    id: "event-1",
    title: "THE PLEROO MASSIVE: Youth Fire Gathering",
    description: "Our monthly flagship gathering of young Kaduna leaders, worshippers, and creatives. Raw worship sessions, prophetic alignment, and heavy community integration. Free food and transport provided from select hubs.",
    dateTime: "Friday, June 5, 2026 at 5:00 PM",
    dateRaw: "2026-06-05",
    time: "05:00 PM",
    location: "Gbagyi Villa, No 5, Omas Event Center, Yakowa Rd, Kaduna 800104, Kaduna",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop",
    category: "Conference",
    rsvpCount: 421
  },
  {
    id: "event-2",
    title: "PNEUMA NIGHT: 6 Hours of Spirit Devotion",
    description: "An overnight immersive prayer and revelation experience. Tap into deep streams of intercession, structural alignment, and prophetic activation for Kaduna State and Northern Nigeria.",
    dateTime: "Friday, June 19, 2026 at 10:00 PM",
    dateRaw: "2026-06-19",
    time: "10:00 PM",
    location: "Gbagyi Villa, No 5, Omas Event Center, Yakowa Rd, Kaduna 800104, Kaduna",
    image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=600&auto=format&fit=crop",
    category: "Prayer",
    rsvpCount: 298
  },
  {
    id: "event-3",
    title: "KADUNA INVASION: Citywide Street Outreach",
    description: "Taking Jesus to the streets. We are feeding hundreds of families, offering medical checks, clothing distributions, and demonstrating the practical love and raw power of God.",
    dateTime: "Saturday, June 27, 2026 at 9:00 AM",
    dateRaw: "2026-06-27",
    time: "09:00 AM",
    location: "Barnawa & Sabo Outposts, Kaduna",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop",
    category: "Outreach",
    rsvpCount: 154
  },
  {
    id: "event-4",
    title: "SUNDAY FULLNESS: Experiencing the Supernatural",
    description: "Join our vibrant Sunday fellowship. A collision of high-energy music, deep theological inspection, and direct encounter with the person of Jesus.",
    dateTime: "Sunday, June 7, 2026 at 9:00 AM",
    dateRaw: "2026-06-07",
    time: "09:00 AM",
    location: "Gbagyi Villa, No 5, Omas Event Center, Yakowa Rd, Kaduna 800104, Kaduna",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop",
    category: "Worship",
    rsvpCount: 884
  }
];

export const MINISTRIES: Ministry[] = [
  {
    id: "min-yth",
    name: "YTH CREW",
    description: "The vibrant heartbeat of Pleroo Place. Designed for secondary and university students looking for raw faith, sound mentorship, and high-energy community circles.",
    frequency: "Saturdays · 4 PM",
    statement: "No safe zones. Only fire zones. Igniting authentic Christian leadership in everyday campuses.",
    cohort: "Gen Z & Teens",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
    tagline: "Culture Shifters"
  },
  {
    id: "min-worship",
    name: "TPI SOUND & WORSHIP",
    description: "An army of sonic pioneers producing prophetic sounds that break chains. We combine state-of-the-art synth beats with raw atmospheric praise.",
    frequency: "Weekly Rehearsals",
    statement: "Releasing acoustic and spiritual weapons designed to trigger dynamic visitations.",
    cohort: "Musicians & vocalists",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop",
    tagline: "Atmosphere Creators"
  },
  {
    id: "min-prayer",
    name: "THE ENCOUNTER ALTAR",
    description: "We believe in prayer that produces structural changes. This is our boiler-room of relentless intercession for territory and men.",
    frequency: "Tuesdays & Thursdays · 6 PM",
    statement: "Unlocking supernatural blueprints and keeping Kaduna burning with holy hunger.",
    cohort: "Relentless intercessors",
    image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=600&auto=format&fit=crop",
    tagline: "Prophetic Watchmen"
  },
  {
    id: "min-media",
    name: "CREATIVE & MEDIA COMMONS",
    description: "Graphic designers, cinematographers, live-stream engineers, and actors using advanced tech to package and display the gospel with raw artistic fidelity.",
    frequency: "Constant Projects",
    statement: "Securing digital frontiers and displaying Christ inside high-concept digital visualizers.",
    cohort: "Designers & Techies",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop",
    tagline: "Digital Frontiersmen"
  }
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    id: "lead-1",
    name: "Joshua Caleb",
    role: "Lead Pastor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    bio: "Pastor Joshua Caleb is a bold, uncompromising reformer with a specific mantle to raise a generation of Spirit-flooded leaders across Northern Nigeria. Armed with systematic theology and deep prophetic experience, his messages break down religion and display Christ in full reality.",
    quote: "Religion is cheap. Fullness is what God paid for. We won't settle for church programs while Kaduna remains thirsty."
  },
  {
    id: "lead-2",
    name: "Sophia Bala",
    role: "Worship & Experience Director",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    bio: "Sophia is a graphic artist and worship pioneer who leads TPI Sound. Her passion is orchestrating sounds and environments that bypass intellectual blockages, pulling hearts straight into deep communion with God.",
    quote: "A true worship atmosphere isn't just nice chords. It's a localized gate of Heaven where anything is possible."
  },
  {
    id: "lead-3",
    name: "Emmanuel 'Ema' Ohaji",
    role: "Media, Tech & Operations Lead",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    bio: "Emmanuel manages all digital workflows, venue setups, and broadcast channels. Bringing professional tech operations experience to the house, he believes that the Gospel deserves the highest absolute packaging.",
    quote: "Excellence is not an option; it's a testimony. We make sure the message of Christ is heard clearly on all avenues."
  }
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: "val-1",
    number: "01",
    title: "Christ Centeredness",
    description: "Every gathering, song, sermon, and coin spent serves one singular focal point: the complete revelation of Jesus Christ. We don't preach systems; we preach a Person."
  },
  {
    id: "val-2",
    number: "02",
    title: "Spiritual Intimacy & Depth",
    description: "We reject superficial entertainment. We hunger for the raw vertical encounter, heavy prayer altars, and deep doctrinal instruction that constructs spiritual weight."
  },
  {
    id: "val-4",
    number: "03",
    title: "Relentless Honor & Generosity",
    description: "We are an oasis of crazy honor. We honor leadership, we honor the weak, and we give aggressively with our life, resources, and speed to fuel the global movement."
  },
  {
    id: "val-3",
    number: "04",
    title: "Vocal and Cultural Influence",
    description: "We exist to formulate solutions. Our creatives, leaders, and members belong in high-ranking societal circles, commanding influence without compromising the truth."
  }
];

export const SERVICE_HOURS = {
  day: "Sundays",
  time: "9:00 AM · Interactive Fellowship",
  location: "Gbagyi Villa, No 5, Omas Event Center, Yakowa Rd, Kaduna 800104, Kaduna",
  shortLocation: "Yakowa Rd, Kaduna",
  whatsappNum: "+2348123456789",
  whatsappGroup: "https://chat.whatsapp.com/G5g2oPlerooGroupFake"
};
