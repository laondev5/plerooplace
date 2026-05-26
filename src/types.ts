export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  duration: string;
  scripture: string;
  videoUrl: string; // YouTube layout id
  thumbnail: string;
  category: "Worship" | "Teaching" | "Youth" | "Special Services";
  description: string;
}

export interface SermonSeries {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  description: string;
  dateTime: string; // human readable like "Sunday, June 1, 9:00 AM"
  dateRaw: string; // YYYY-MM-DD
  time: string; // e.g. "09:00 AM"
  location: string;
  image: string;
  category: "Youth" | "Prayer" | "Worship" | "Outreach" | "Conference";
  rsvpCount: number;
}

export interface Ministry {
  id: string;
  name: string;
  description: string;
  frequency: string;
  statement: string;
  cohort: string; // e.g., "Gen Z & Millennials"
  image: string;
  tagline: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  quote?: string;
}

export interface CoreValue {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface PrayerRequest {
  id: string;
  name: string;
  whatsapp: string;
  request: string;
  isUrgent: boolean;
  timestamp: string;
}

export interface RSVPRecord {
  id: string;
  eventId: string;
  name: string;
  email: string;
  whatsapp: string;
}

export interface GivingRecord {
  id: string;
  name: string;
  email: string;
  amount: number;
  purpose: string;
  date: string;
  recurrence: "Once" | "Weekly" | "Monthly";
}
