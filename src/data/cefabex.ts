export const CEFABEX_MEDIA = {
  logo: {
    src: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860492-c6lxmfx6.png",
    alt: "Cefabex Innovations emblem logo",
  },
  founder: {
    src: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860494-aepl6y9p.jpg",
    alt: "Fathima Rahna R, Founder and Managing Director of Cefabex Innovations",
  },
  team: {
    src: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860494-7cqflnmb.jpg",
    alt: "Cefabex Innovations team standing together at an innovation event",
  },
  ideation: {
    src: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860495-nswm4qsr.jpg",
    alt: "District Level Ideation Camp achievement at Rohini College of Engineering and Technology, Kanyakumari",
  },
  rover: {
    src: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798480860495-xor97lf4.jpg",
    alt: "Cefabex Innovations IoT Expo Rover prototype displayed at an expo",
  },
} as const;

export const CEFABEX_INFO = {
  name: "Cefabex Innovations",
  shortName: "CEFABEX",
  tagline: "BUILD REACH GROW",
  heroHeadline: "Ideas Have Potential. We Help Them Become Reality.",
  location: "Kanyakumari",
  founderName: "Fathima Rahna R",
  founderRole: "Founder & MD",
  phoneDisplay: "9600371766",
  phoneHref: "tel:+919600371766",
  email: "cefabex.cfb@gmail.com",
  emailHref: "mailto:cefabex.cfb@gmail.com",
  instagramHandle: "@cefabex.cfb",
  instagramHref: "https://www.instagram.com/cefabex.cfb/",
} as const;

export type CefabexProject = {
  number: string;
  name: string;
  category: string;
  description: string;
};

export const CEFABEX_PROJECTS: CefabexProject[] = [
  {
    number: "01",
    name: "Wedding Website",
    category: "Web Development",
    description:
      "A clean digital invitation website sharing event schedules, venue details, and celebration moments smoothly on mobile and desktop.",
  },
  {
    number: "02",
    name: "Ecommerce Website",
    category: "Web Development",
    description:
      "An online storefront built for browsing products, organizing categories, and guiding shoppers cleanly toward enquiries or orders.",
  },
  {
    number: "03",
    name: "Fashion Website",
    category: "Web Development",
    description:
      "A visual-first apparel showcase designed to present collections, lookbooks, and brand details with crisp responsive layouts.",
  },
  {
    number: "04",
    name: "LYCA",
    category: "Digital Project",
    description:
      "A custom digital concept developed to bring clear user interaction, structured workflows, and modern presentation together.",
  },
  {
    number: "05",
    name: "Queue-Free",
    category: "Smart Solution",
    description:
      "A queue-reduction solution aimed at making waiting lines more organized and saving time during busy service hours.",
  },
  {
    number: "06",
    name: "Registered Trees",
    category: "Environment & Tracking",
    description:
      "A digital registry concept focused on logging and organizing tree records so planting and care efforts stay easy to track.",
  },
  {
    number: "07",
    name: "IoT Rover",
    category: "IoT & Hardware",
    description:
      "A connected rover prototype built and showcased at an expo to demonstrate remote control, sensing, and hands-on hardware engineering.",
  },
  {
    number: "08",
    name: "Smart Stick",
    category: "IoT & Assistive Tech",
    description:
      "An assistive smart stick prototype designed with sensor-based feedback to support safer everyday navigation.",
  },
];

export const CEFABEX_SERVICE_NAMES = [
  "Website Development",
  "App Development",
  "IoT & AI Solutions",
  "Marketing & Branding",
  "IEEE Project Support",
  "ATS Resume Building",
] as const;

export const CEFABEX_ACHIEVEMENTS = [
  {
    badge: "22.06.2026 · Kanyakumari",
    title: "District Level Ideation Camp",
    subtitle: "Rohini College of Engineering and Technology",
    description:
      "Out of 15,000+ innovative ideas submitted across Tamil Nadu, 498 teams were selected for the Ideation Camp. From Kanyakumari District, 18 teams from various colleges participated in the camp graced by Chief Guest Ms. Monica, Assistant Collector, with jury members Mr. Rimal (Noorul Islam College), Mr. Ajith Kumar (EDII-TN), and Mr. Anton Richards (Startup Admin, Kanyakumari District).",
    imageSrc: CEFABEX_MEDIA.ideation.src,
    imageAlt: CEFABEX_MEDIA.ideation.alt,
    fit: "contain" as const,
  },
  {
    badge: "Hardware Showcase",
    title: "IoT Expo Rover",
    subtitle: "Connected Prototype Demonstration",
    description:
      "A hands-on IoT rover prototype presented at the expo, reflecting our focus on turning practical hardware concepts into working demonstrations.",
    imageSrc: CEFABEX_MEDIA.rover.src,
    imageAlt: CEFABEX_MEDIA.rover.alt,
    fit: "cover" as const,
  },
  {
    badge: "Collaboration",
    title: "The Cefabex Team",
    subtitle: "Building Together in Kanyakumari",
    description:
      "Our team collaborating across websites, apps, IoT & AI builds, branding, student project guidance, and career readiness.",
    imageSrc: CEFABEX_MEDIA.team.src,
    imageAlt: CEFABEX_MEDIA.team.alt,
    fit: "cover" as const,
  },
];
