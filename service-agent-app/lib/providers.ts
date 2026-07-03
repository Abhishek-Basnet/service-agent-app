// ============================================================================
// PROVIDER DIRECTORY
// ----------------------------------------------------------------------------
// This is the single source of truth for every service provider (plumber,
// electrician, etc.) using the app. To onboard a new provider, copy an
// existing entry, change the `slug` (this becomes their URL:
// yourapp.com/<slug>), and fill in their details. To update someone's
// hours, rate, or services, just edit their entry and redeploy.
//
// Later, if you want providers to self-edit, this file can be swapped for
// a database table with the exact same shape — nothing else in the app
// needs to change.
// ============================================================================

export interface ServiceItem {
  name: string;
  description: string;
  estimatedPrice?: string; // free text, e.g. "$120 flat" or "Quoted on-site"
}

export interface ScheduleDay {
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  hours: string; // "8:00 AM - 5:00 PM" or "Closed"
}

export interface ServiceProvider {
  slug: string; // URL path: /[slug]
  businessName: string;
  tradeType: string; // "Plumber", "Electrician", "HVAC Technician", etc.
  tagline: string;
  brand: {
    accent: string; // primary brand color, hex
    accentDark: string; // darker shade of accent, used for text-on-accent contrast
    logoUrl?: string; // optional, falls back to initials
  };
  contact: {
    phone?: string;
    email?: string;
  };
  serviceArea: string; // "Greater Boston Area", "Dallas-Fort Worth", etc.
  hourlyRate: number;
  currency: string; // "USD"
  minimumCallOutFee?: string; // e.g. "$65 trip charge, waived if hired"
  availabilityNote: string; // human-readable current status, e.g. "Booking now for next week"
  schedule: ScheduleDay[];
  services: ServiceItem[];
  emergencyAvailable: boolean;
}

export const providers: Record<string, ServiceProvider> = {
  "plumber-joe": {
    slug: "plumber-joe",
    businessName: "Joe's Plumbing Co.",
    tradeType: "Plumber",
    tagline: "Fast, fair-priced plumbing for the Dallas-Fort Worth metro.",
    brand: {
      accent: "#1E6F5C",
      accentDark: "#123F34",
    },
    contact: {
      phone: "(214) 555-0142",
      email: "joe@joesplumbingco.com",
    },
    serviceArea: "Dallas-Fort Worth, TX",
    hourlyRate: 95,
    currency: "USD",
    minimumCallOutFee: "$49 trip charge, waived if you hire Joe for the job",
    availabilityNote: "Booking new jobs starting Thursday this week.",
    schedule: [
      { day: "Mon", hours: "8:00 AM - 5:00 PM" },
      { day: "Tue", hours: "8:00 AM - 5:00 PM" },
      { day: "Wed", hours: "8:00 AM - 5:00 PM" },
      { day: "Thu", hours: "8:00 AM - 5:00 PM" },
      { day: "Fri", hours: "8:00 AM - 3:00 PM" },
      { day: "Sat", hours: "9:00 AM - 12:00 PM" },
      { day: "Sun", hours: "Closed" },
    ],
    services: [
      { name: "Leak repair", description: "Diagnosing and fixing leaking pipes, fixtures, or valves.", estimatedPrice: "$95-$250" },
      { name: "Drain clearing", description: "Clogged sinks, tubs, or main lines.", estimatedPrice: "$120-$300" },
      { name: "Water heater install/repair", description: "Tank and tankless units, gas or electric.", estimatedPrice: "Quoted on-site" },
      { name: "Fixture installation", description: "Faucets, toilets, garbage disposals.", estimatedPrice: "$100-$220" },
    ],
    emergencyAvailable: true,
  },

  "spark-electric": {
    slug: "spark-electric",
    businessName: "Spark City Electric",
    tradeType: "Electrician",
    tagline: "Licensed electrical work, done right the first time.",
    brand: {
      accent: "#D4A017",
      accentDark: "#7A5A0A",
    },
    contact: {
      phone: "(469) 555-0199",
      email: "hello@sparkcityelectric.com",
    },
    serviceArea: "Arlington & Mid-Cities, TX",
    hourlyRate: 110,
    currency: "USD",
    minimumCallOutFee: "$59 diagnostic fee",
    availabilityNote: "Fully booked this week, next opening is Monday.",
    schedule: [
      { day: "Mon", hours: "7:30 AM - 6:00 PM" },
      { day: "Tue", hours: "7:30 AM - 6:00 PM" },
      { day: "Wed", hours: "7:30 AM - 6:00 PM" },
      { day: "Thu", hours: "7:30 AM - 6:00 PM" },
      { day: "Fri", hours: "7:30 AM - 4:00 PM" },
      { day: "Sat", hours: "Closed" },
      { day: "Sun", hours: "Closed" },
    ],
    services: [
      { name: "Panel upgrades", description: "Replacing outdated breaker panels, increasing capacity.", estimatedPrice: "Quoted on-site" },
      { name: "Outlet & switch repair", description: "Installs, replacements, and troubleshooting.", estimatedPrice: "$85-$180" },
      { name: "Lighting installation", description: "Fixtures, recessed lighting, ceiling fans.", estimatedPrice: "$110-$300" },
      { name: "Whole-home rewiring", description: "For older homes or renovations.", estimatedPrice: "Quoted on-site" },
    ],
    emergencyAvailable: false,
  },
};

export function getProvider(slug: string): ServiceProvider | undefined {
  return providers[slug];
}

export function getAllSlugs(): string[] {
  return Object.keys(providers);
}
