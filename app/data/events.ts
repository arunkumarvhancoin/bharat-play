export interface EventMediaItem {
  type: "image" | "video";
  url: string;
  poster?: string;
  title: string;
  caption?: string;
}

export interface EventCollaborator {
  name: string;
  logo: string;
  url?: string;
  label?: string;
}

export interface ScheduledEvent {
  id: string;
  date: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD (inclusive last day; defaults to date)
  formattedDate: string; // e.g. "Saturday, 07 Nov 2026"
  scheduleHighlight?: string; // e.g. "Sundays Only · 5 Sessions"
  sessionDates?: string[]; // e.g. ["Jan 3", "Jan 10", ...]
  time: string;
  title: string;
  category: string;
  game: string;
  venue: string;
  venueAddress: string;
  city: string;
  capacity: string;
  description: string;
  price: string;
  regularPrice?: string;
  priceNote?: string;
  groupDiscount?: {
    minQty: number;
    pricePerStudent: number;
  };
  badge?: string;
  ageGroup?: string;
  duration?: string;
  language?: string;
  slots: string[];
  about: string[];
  highlights: string[];
  venueDiscount?: string;
  isEarlyBird?: boolean;
  linkedinUrl?: string;
  instagramUrl?: string;
  mapUrl?: string;
  collaborator?: EventCollaborator;
  media?: EventMediaItem[];
  status: "upcoming" | "conducted";
}

export const EVENTS_DATA: ScheduledEvent[] = [
  /*
  // =========================================================================
  // 0. CHENNAI@2050 INNOVATION CHALLENGE — 1-DAY APPLIED GAME CHAMPIONSHIP (COMMENTED OUT)
  //    3 Applied Games: City Runners, Energetic, Master of Disaster (MoD)
  //    Victoria Hall, Central, Chennai · Republic Day 2026 / Tamil New Year Day
  //    Prizes: ₹15,000 / ₹10,000 / ₹5,000 · GCC / Mayor / Education Secy
  // =========================================================================
  {
    id: "chennai-2050-innovation-challenge",
    date: "2026-01-26",
    formattedDate: "Monday, 26 Jan 2026 · Alt: Tamil New Year Day (14 Apr 2026)",
    time: "9:00 AM – 5:30 PM (Full 1-Day Championship)",
    title: "INNOVATION CHALLENGE: CHENNAI@2050",
    category: "1-Day Inter-School Applied Game Championship",
    game: "3 Applied Games: City Runners · Energetic · Master of Disaster (MoD)",
    venue: "Victoria Hall, Central, Chennai",
    venueAddress: "Victoria Public Hall, EVR Periyar Salai, Park Town (Near Ripon Building & Chennai Central Station), Chennai, Tamil Nadu 600003",
    city: "Chennai",
    capacity: "Open to Schools across Chennai · 1 or 2 Teams per School (4–6 Students/Team)",
    price: "Free School Team Registration (Sponsored Entry)",
    badge: "₹30,000 Total Prize Pool · Conferred by GCC / Mayor / Education Secy",
    ageGroup: "School Children Aged 10+ (Grades 6 to 12)",
    duration: "1 Full Day (9:00 AM – 5:30 PM)",
    language: "English & Tamil",
    collaborator: {
      name: "TTOX WITS & Civic Partners",
      logo: "/partners/ttox.png",
      url: "https://ttox.in/pages/wits",
      label: "Inter-School Simulation Championship",
    },
    slots: [
      "9:00 AM – 5:30 PM (Full-Day Championship)",
    ],
    description: "A premier 1-Day In-Person Applied Game Championship for school children (aged 10+) across Chennai. Schools register 1 or 2 teams to tackle Chennai's 2050 future through 3 applied games: City Runners, Energetic, and Master of Disaster (MoD) at historic Victoria Hall, Central. ₹30,000 cash prizes, award ceremony with city dignitaries, and Play Labs advocacy.",
    about: [
      "INNOVATION CHALLENGE: CHENNAI@2050 is Chennai's premier 1-day inter-school applied game tournament where young minds tackle complex urban, energy, and climate futures using tangible serious games.",
      "Date: Monday, 26 Jan 2026 (Republic Day) · Alternative Date: Tamil New Year Day (14 April 2026).",
      "Venue: Historic Victoria Hall, Central, Chennai (adjacent to Ripon Building & Chennai Central).",
      "Eligibility: School children aged 10+ (Grades 6 to 12). Schools can register 1 or 2 official teams (4 to 6 student delegates per team + faculty coordinator).",
      "3-Stage Applied Games Tournament Format:",
      "• Stage 1: City Runners — Collaborative urban governance, public transit, liveability, municipal budgets, and civic resource allocation.",
      "• Stage 2: Energetic — Clean energy transition, regional grid balancing, renewable buildout (solar/wind), and carbon emissions math.",
      "• Final Stage: Master of Disaster (MoD) — Extreme weather preparedness, flood resilience, heatwave response, and municipal crisis coordination.",
      "Grand Prize Pool: 1st Prize: ₹15,000 | 2nd Prize: ₹10,000 | 3rd Prize: ₹5,000 + Championship Trophies, Medals & Merit Citations for all teams.",
      "Dignitary Award Ceremony: Conferred by Joint Commissioner of Greater Chennai Corporation (GCC) / Mayor of Chennai Corporation / Education Secretary, Tamil Nadu.",
      "Commercial Sponsorships: Open to commercial leaders across banking, hospitality, tourism, public transport, real estate, and restaurants.",
      "Strategic Institutional Outcome: Recommending participating schools establish PLAY LABS where learners sharpen systems-thinking early and build tools that catalyze social change beyond the classroom."
    ],
    highlights: [
      "1-Day Inter-School Tabletop Simulation Championship",
      "Venue: Historic Victoria Hall, Central, Chennai",
      "Tentative Date: 26 Jan 2026 (Republic Day) · Alternative: Tamil New Year Day (14 Apr 2026)",
      "3 Applied Games: City Runners · Energetic · Master of Disaster (MoD)",
      "Target Audience: School Children Aged 10+ (Grades 6 to 12)",
      "School Delegation: 1 or 2 Teams per School (4–6 Students per Team)",
      "₹30,000 Cash Prize Pool (1st: ₹15,000 | 2nd: ₹10,000 | 3rd: ₹5,000)",
      "Award Ceremony by GCC Joint Commissioner / Mayor Chennai Corporation / Education Secretary",
      "Commercial Sponsorship Opportunities for Banks, Hotels, Transport & Real Estate",
      "Print, Radio & TV Media Partnerships",
      "Advocacy for in-school PLAY LABS to nurture long-term young innovators"
    ],
    mapUrl: "https://maps.google.com/?q=Victoria+Public+Hall+EVR+Periyar+Salai+Park+Town+Chennai",
    media: [
      {
        type: "image",
        url: "/cr.webp",
        title: "City Runners · Urban Governance Simulation",
        caption: "Stage 1 game: Simulating liveable cities, transit networks, and civic budgets",
      },
      {
        type: "image",
        url: "/cr2.webp",
        title: "Youth Tabletop Simulation Gameplay",
        caption: "School teams collaborating across multi-role decision tables",
      },
      {
        type: "image",
        url: "/partners/ttox.png",
        title: "TTOX WITS Partnership",
        caption: "High-energy game tournament model adapted for Chennai's future",
      },
      {
        type: "image",
        url: "/about.webp",
        title: "Systems Thinking Around the Board",
        caption: "Students discovering systemic cause-and-effect through physical play",
      },
    ],
    status: "upcoming",
  },
  */
  // =========================================================================
  // 0. GAME DESIGN BOOTCAMP (CHENNAI)
  //    Facilitated by Dr. Balaji Kalluri (Bharat Play Innovations)
  //    Dates: Jan 24, 31, Feb 7 & 14, 2027 (4 Sundays) · Pitch Day: 14th Feb 2027
  //    VIBGYOR Space, Anna Nagar, Chennai · Ages 10–16 · ₹3,600 (Early Bird before 31 Dec & Group: ₹2,700)
  // =========================================================================
  {
    id: "game-design-bootcamp",
    date: "2027-01-24",
    endDate: "2027-02-14",
    formattedDate: "Sundays Only · Jan 24, 31, Feb 7 & 14, 2027",
    time: "10:00 AM – 1:00 PM (Sundays)",
    title: "Play Experience Design Bootcamp",
    category: "Bootcamp",
    game: "Board Game Prototyping & AI Art",
    venue: "VIBGYOR Space, Anna Nagar",
    venueAddress: "VIBGYOR Space, Anna Nagar, Chennai, Tamil Nadu 600040",
    city: "Chennai",
    capacity: "Limited Cohort · Ages 10–16",
    price: "₹2,700 / Student",
    regularPrice: "₹3,600",
    priceNote: "Early Bird till Jan 10 (Reg. ₹3,600) · Group (3+): ₹2,200 / person (Reg. ₹2,700)",
    groupDiscount: {
      minQty: 3,
      pricePerStudent: 2200,
    },
    badge: "Early Bird Till Jan 10 · ₹2,700",
    isEarlyBird: true,
    ageGroup: "10–16 Years",
    duration: "3 Hours / Session",
    language: "English",
    slots: [
      "Sundays Only: Jan 24, 31, Feb 7 & 14, 2027 (10:00 AM – 1:00 PM)",
    ],
    description: "From idea to original game in 4 Sundays (Jan 24, 31, Feb 7 & 14, 2027) at VIBGYOR Space, Anna Nagar, Chennai. Facilitated by Dr. Balaji Kalluri for students aged 10–16 to learn by making—decoding award-winning games, rapidly prototyping, playtesting, and pitching their own original games to the jury.",
    about: [
      "Facilitated by Dr. Balaji Kalluri, a global awards-winning creative educator, on behalf of Bharat Play Innovations.",
      "Schedule: 4 Sundays — Jan 24, Jan 31, Feb 7 & Feb 14, 2027 (3 Hours / Session) at VIBGYOR Space, Anna Nagar, Chennai.",
      "Designed for students aged 10–16 years to learn by making: decode existing award-winning games, rapidly prototype, playtest, and build early foundations as creative UI/UX designers, storytellers, innovators, and problem-solvers.",
      "Jury Pitch Day (14th Feb 2027): Participants pitch their own original creative games to an external jury panel.",
      "Early Bird (Till Jan 10): ₹2,700 / person (Regular: ₹3,600) · Group of 3+ members: ₹2,200 / person (Regular: ₹2,700).",
      "Includes Participation Certificate & Exciting Awards for the Best Game."
    ],
    highlights: [
      "4 Sundays: Jan 24, 31, Feb 7 & 14, 2027 (3 Hours / Session)",
      "Venue: VIBGYOR Space, Anna Nagar, Chennai",
      "For students aged 10–16 years",
      "Facilitated by Dr. Balaji Kalluri (Global Awards-Winning Creative Educator)",
      "Decode award-winning games, rapidly prototype, playtest & pitch to the jury",
      "Early Bird (Till Jan 10): ₹2,700 / person (Reg. ₹3,600) · Group (3+): ₹2,200 / person (Reg. ₹2,700)",
      "Participation Certificate & Exciting Awards for the Best Game"
    ],
    mapUrl: "https://maps.google.com/?q=Anna+Nagar+Chennai+Tamil+Nadu",
    status: "upcoming",
  },
  // =========================================================================
  // 1. Keep it simple. Saturdays4SocialGames. Time: 5-7pm.
  //    Create a Reservation page to book seats. Venue to be announced closer to the date.
  //    Limited seats to 15. Open for all ages. Game theme is a kept discrete/surprise. Price: 99/pax
  // =========================================================================
  {
    id: "saturdays-4-social-games",
    date: "2026-11-07",
    formattedDate: "Saturday, 07 Nov 2026",
    time: "5-7pm",
    title: "Saturdays4SocialGames",
    category: "Tabletop Social Play",
    game: "Curated Surprise Game Theme",
    venue: "Venue to be announced closer to the date",
    venueAddress: "Venue details will be shared directly with registered participants closer to the date",
    city: "Venue TBA",
    capacity: "Limited to 15 Seats · Open to All Ages",
    price: "₹99 / pax",
    badge: "Limited to 15 Seats · ₹99 / pax",
    ageGroup: "Open for all ages",
    duration: "2 Hours (5:00 PM – 7:00 PM)",
    language: "English & Regional",
    slots: [
      "5:00 PM – 7:00 PM",
    ],
    description: "Join us for Saturdays4SocialGames — an intimate, screen-free evening of thoughtful tabletop play. Open to all ages, with an exciting surprise game theme curated for the session. Limited to 15 seats. Venue details will be announced closer to the date.",
    about: [
      "Saturdays4SocialGames is Bharat Play's community play evening dedicated to screen-free social interaction, strategy, and systems thinking.",
      "Time: 5:00 PM – 7:00 PM · Price: ₹99 per participant.",
      "Open to all ages and experience levels — from curious beginners to seasoned tabletop enthusiasts.",
      "The game theme is kept as an exciting surprise, revealed at the table by our facilitators.",
      "Seats are strictly capped at 15 to ensure an engaging, personalized play experience. Venue details will be shared directly with confirmed participants closer to the date."
    ],
    highlights: [
      "Saturdays4SocialGames Community Tabletop Session",
      "Time: 5:00 PM – 7:00 PM",
      "Capacity: Strictly limited to 15 seats",
      "Open to all ages and experience levels",
      "Curated surprise game theme revealed on game night",
      "Price: ₹99 / pax",
      "Venue details shared directly closer to the event date"
    ],
    instagramUrl: "https://www.instagram.com/p/DdE6Uigk9zS/?utm_source=ig_web_button_share_sheet&stkn=MzRlODBiNWFlZA%3D%3D&img_index=1",
    media: [
      {
        type: "image",
        url: "/events_media/serious_games_saturday/saturday_slide_1.jpg",
        title: "Saturdays4SocialGames · Community Gathering",
        caption: "Screen-free social games in an intimate community setting",
      },
      {
        type: "video",
        url: "/events_media/serious_games_saturday/saturday_video_1.mp4",
        poster: "/events_media/serious_games_saturday/saturday_slide_3.jpg",
        title: "Live Tabletop Gameplay",
        caption: "Participants making tactical turns and social moves",
      },
      {
        type: "image",
        url: "/events_media/serious_games_saturday/saturday_slide_2.jpg",
        title: "Participants Around the Board",
        caption: "Collaborative systems thinking in an engaging, screen-free environment",
      },
      {
        type: "video",
        url: "/events_media/serious_games_saturday/saturday_video_2.mp4",
        poster: "/events_media/serious_games_saturday/saturday_slide_5.jpg",
        title: "Live Facilitation & Systems Debrief",
        caption: "Facilitators explaining rules and playful dynamics",
      },
    ],
    status: "conducted",
  },

  // =========================================================================
  // 2. 14th Nov : CHILDREN'S DAY PLAY WORKSHOP
  //    A The Board Room x Bharat Play Innovations
  //    Venue: The Board Room, Mylapore. Price: INR 649 / pax (₹500 workshop + ₹149 redeemed on Food & Beverages at cafe)
  // =========================================================================
  {
    id: "childrens-day-play-workshop",
    date: "2026-11-14",
    formattedDate: "Saturday, 14 Nov 2026",
    time: "10:00 AM – 1:00 PM",
    title: "Children's Day Play Workshop: The Board Room × Bharat Play Innovations",
    category: "Children's Day Play Workshop",
    game: "CITY RUNNERS",
    venue: "The Board Room, Mylapore",
    venueAddress: "The Board Room, Mylapore, Chennai, Tamil Nadu",
    city: "Chennai",
    capacity: "6 Players Per Table · Age 10+",
    price: "INR 649 / pax (Pay at Venue)",
    badge: "Pay at Venue · ₹649",
    ageGroup: "10+ (parents and grandparents are encouraged to join the table)",
    duration: "3 Hours (10:00 AM – 1:00 PM)",
    language: "English & Tamil",
    collaborator: {
      name: "The Board Room",
      logo: "/partners/the-board-room.png",
      url: "https://theboardroomindia.com",
      label: "Collaborated with The Board Room",
    },
    slots: [
      "10:00 AM – 1:00 PM",
    ],
    description: "Celebrate Children's Day with an extraordinary, screen-free tabletop workshop at The Board Room, Mylapore. Experience CITY RUNNERS, our cooperative strategy game of livable cities and urban governance. Bring your family and friends for an unforgettable day of playful problem-solving!",
    about: [
      "Celebrate Children's Day with an extraordinary, screen-free tabletop simulation where players take on interconnected civic roles to build a thriving, resilient city.",
      "Date: Saturday, 14 Nov 2026 · Time: 10:00 AM – 1:00 PM · Venue: The Board Room, Mylapore.",
      "Game: CITY RUNNERS — A cooperative strategy game exploring livable cities, urban systems, and collective governance.",
      "Age: 10+ (parents, grandparents, and youth are warmly welcomed to join the table).",
      "Table Pods: 6 players per table for optimal collaboration and immersive play.",
      "Price: INR 649 per participant (Pay at the venue on arrival · includes ₹500 workshop fee + ₹149 voucher redeemable on Food & Beverages at the cafe).",
      "Reservation: Instant seat reservation via WhatsApp (+91 82371 32553) with immediate confirmation. No advance online payment required.",
      "Bring your friends and family, and experience Children's Day like never before!"
    ],
    highlights: [
      "Date: Saturday, 14 Nov 2026 · 10:00 AM – 1:00 PM",
      "Venue: The Board Room, Mylapore, Chennai",
      "Game: CITY RUNNERS (Cooperative Strategy · Livable Cities · Urban Governance)",
      "Age: 10+ (parents, grandparents & youth warmly welcomed)",
      "Small-table format: 6 players per table",
      "Price: INR 649/pax (Pay at the venue on arrival · ₹500 workshop + ₹149 F&B cafe voucher included)",
      "Instant seat reservation via WhatsApp (+91 82371 32553)",
      "Guided facilitation and debrief by Bharat Play"
    ],
    media: [
      {
        type: "image",
        url: "/cr.webp",
        title: "City Runners · Tabletop Game Board",
        caption: "Cooperative strategy game simulating livable cities & urban governance",
      },
      {
        type: "image",
        url: "/cr2.webp",
        title: "Interactive Classroom & Workshop Play",
        caption: "Multi-player table pods making collective city decisions",
      },
      {
        type: "image",
        url: "/events_media/serious_games_saturday/saturday_slide_1.jpg",
        title: "Screen-Free Community Play",
        caption: "Friends and families collaborating around physical serious games",
      },
      {
        type: "video",
        url: "/events_media/serious_games_saturday/saturday_video_1.mp4",
        poster: "/events_media/serious_games_saturday/saturday_slide_3.jpg",
        title: "Live Tabletop Gameplay",
        caption: "Participants making tactical moves and trade-offs",
      },
    ],
    status: "conducted",
  },

  // =========================================================================
  // 3. 18th Nov : CITY RUNNERS Workshop @ Alliance Française de Bangalore
  // =========================================================================
  {
    id: "city-runners-workshop-bangalore",
    date: "2026-11-18",
    formattedDate: "Wednesday, 18 Nov 2026",
    time: "Slot 1: 11 AM – 1 PM · Slot 2: 4 PM – 6 PM",
    title: "City Runners Workshop · Bengaluru",
    category: "Simulation Workshop",
    game: "CITY RUNNERS",
    venue: "Alliance Française de Bangalore",
    venueAddress: "108 Thimmaiah Road, Vasanth Nagar, Bengaluru, Karnataka 560052",
    city: "Bengaluru",
    capacity: "2 Dedicated Sessions (RSVP Required)",
    price: "Free Entry",
    badge: "Limited Seats",
    ageGroup: "Open for all ages",
    duration: "2 Hours per session",
    language: "English & Kannada",
    collaborator: {
      name: "Alliance Française de Bangalore",
      logo: "/partners/alliance-francaise.svg",
      url: "https://bangalore.afindia.org",
      label: "Collaborated with Alliance Française de Bangalore",
    },
    slots: [
      "11:00 AM – 1:00 PM",
      "4:00 PM – 6:00 PM",
    ],
    description: "Hands-on guided simulation workshop of City Runners at Alliance Française de Bangalore exploring urban governance and public transit. Pre-registration required.",
    about: [
      "Join Bharat Play at Alliance Française de Bangalore for a hands-on guided simulation of our cooperative strategy game: CITY RUNNERS.",
      "Tackle real-world urban challenges together, balancing municipal budgets, citizen happiness, and sustainable infrastructure.",
      "Two time slots available: Morning (11:00 AM – 1:00 PM) and Evening (4:00 PM – 6:00 PM). Seating is capped per table to preserve high-interaction play."
    ],
    highlights: [
      "Date: Wednesday, 18 Nov 2026",
      "Slots: 11:00 AM – 1:00 PM & 4:00 PM – 6:00 PM",
      "Venue: Alliance Française de Bangalore",
      "Game: CITY RUNNERS (Livable Cities & Urban Governance)",
      "Admission: Free Entry (RSVP required)"
    ],
    mapUrl: "https://maps.google.com/?q=Alliance+Française+de+Bangalore+108+Thimmaiah+Rd+Vasanth+Nagar+Bengaluru",
    media: [
      {
        type: "image",
        url: "/cr.webp",
        title: "City Runners · Tabletop Game Board",
        caption: "Cooperative strategy game simulating livable cities & urban governance",
      },
      {
        type: "image",
        url: "/cr2.webp",
        title: "Interactive Classroom & Workshop Play",
        caption: "Multi-player table pods making collective city decisions",
      },
      {
        type: "image",
        url: "/events_media/serious_games_saturday/saturday_slide_1.jpg",
        title: "Screen-Free Community Play",
        caption: "Collaborative systems thinking in an engaging, screen-free environment",
      },
      {
        type: "video",
        url: "/events_media/serious_games_saturday/saturday_video_1.mp4",
        poster: "/events_media/serious_games_saturday/saturday_slide_3.jpg",
        title: "Live Tabletop Gameplay",
        caption: "Participants making tactical moves and trade-offs",
      },
    ],
    status: "conducted",
  },

  // =========================================================================
  // 4. 26th Nov : Special public play workshop on the occassion of NATIONAL CONSTITUTION DAY.
  // =========================================================================
  {
    id: "national-constitution-day-workshop",
    date: "2026-11-26",
    formattedDate: "Thursday, 26 Nov 2026",
    time: "Timings TBA",
    title: "National Constitution Day Workshop",
    category: "Public Workshop",
    game: "Constitution Day Simulation",
    venue: "Venue to be announced soon",
    venueAddress: "Venue details and ticket fee will be announced soon",
    city: "Venue TBA",
    capacity: "Early Bird RSVP Open",
    price: "Ticketed (Fee TBA)",
    badge: "Early Bird Open",
    ageGroup: "Open for all ages",
    isEarlyBird: true,
    slots: [
      "Early Bird Reservation",
    ],
    description: "Special public play workshop celebrating National Constitution Day. Explore democratic deliberation and constitutional governance through interactive tabletop play.",
    about: [
      "Special public play workshop on the occasion of National Constitution Day.",
      "An experiential simulation bringing constitutional principles and collaborative civic dilemmas to the game table.",
      "Early bird reservations are open now to secure priority seating once the venue and fee are finalized.",
    ],
    highlights: [
      "Date: Thursday, 26 Nov 2026",
      "Theme: Democratic deliberation & civic dilemmas",
      "Open to students, educators, and the public",
      "Venue & ticket pricing announced soon",
    ],
    status: "conducted",
  },

  // =========================================================================
  // 5. 5-6 Dec : CITY RUNNERS Game Exhibition at TTOX WINTER CONVENTION
  // =========================================================================
  {
    id: "ttox-winter-convention-2026",
    date: "2026-12-05",
    endDate: "2026-12-06",
    formattedDate: "Sat & Sun, 05–06 Dec 2026",
    time: "Full Weekend",
    title: "TTOX Winter Convention 2026 · Bengaluru",
    category: "Convention Exhibition",
    game: "CITY RUNNERS + Upcoming Release",
    venue: "Infantry Road",
    venueAddress: "Infantry Road, Bengaluru",
    city: "Bengaluru",
    capacity: "Advance Seat Reservation",
    price: "Free Entry",
    badge: "Special Discounts",
    venueDiscount: "Avail special discount at the venue to buy our games",
    collaborator: {
      name: "TTOX",
      logo: "/partners/ttox.png",
      url: "https://ttox.in",
      label: "Collaborated with TTOX",
    },
    slots: [
      "05 Dec · Book Your Seat",
      "06 Dec · Book Your Seat",
    ],
    description: "Visit the Bharat Play pavilion at TTOX Winter Convention 2026 on Infantry Road, Bengaluru. Featuring City Runners live exhibition and guided play sessions for our next tabletop release.",
    about: [
      "Bharat Play exhibits at the TTOX Winter Convention 2026 on 5–6 December at Infantry Road, Bengaluru.",
      "Explore the full City Runners exhibition and join guided play sessions for our upcoming new tabletop title.",
      "Special on-venue discounts available on all Bharat Play games and collector editions."
    ],
    highlights: [
      "Dates: Saturday & Sunday, 05–06 Dec 2026",
      "Venue: Infantry Road, Bengaluru",
      "In collaboration with TTOX",
      "Live game exhibition & upcoming title play sessions",
      "Admission: Free Entry (RSVP recommended)"
    ],
    status: "conducted",
  },

  // =========================================================================
  // 6. 5th Dec : CITY RUNNERS Public Session @ Quest Learning Center
  //    Saturday Game Session Series (Part 1) · 4:00 PM – 6:00 PM (2 Hours)
  //    Besant Nagar, Chennai · Fee: ₹649
  // =========================================================================
  {
    id: "city-runners-quest-besant-nagar",
    date: "2026-12-05",
    formattedDate: "Saturday, 05 Dec 2026",
    time: "4:00 PM – 6:00 PM",
    title: "City Runners: Saturday Game Session Series @ Quest",
    category: "Saturday Game Session Series",
    game: "CITY RUNNERS",
    venue: "Quest Learning Center, Besant Nagar",
    venueAddress: "Quest Learning Center, Besant Nagar, Chennai, Tamil Nadu 600090",
    city: "Chennai",
    capacity: "Limited Seats · Small Cohort",
    price: "INR 649 / pax",
    badge: "Saturday Series · Limited Seats",
    ageGroup: "Open for all ages (10+ recommended)",
    duration: "2 Hours (4:00 PM – 6:00 PM)",
    language: "English & Tamil",
    slots: [
      "4:00 PM – 6:00 PM",
    ],
    description: "Join Bharat Play for the City Runners Saturday Game Session Series at Quest Learning Center, Besant Nagar. A 2-hour interactive public tabletop session exploring liveable cities, municipal budgeting, and collaborative urban governance.",
    about: [
      "Bharat Play is running a public game session of CITY RUNNERS as part of our confirmed 2-Saturday Game Session Series.",
      "Date & Time: Saturday, 05 Dec 2026 · 4:00 PM – 6:00 PM (Duration: 2 hours).",
      "Venue: Quest Learning Center, Besant Nagar, Chennai.",
      "Small-cohort format to ensure deep collaboration, peer discussion, and hands-on systems facilitation.",
      "Game: CITY RUNNERS — A cooperative strategy game simulating participatory urban governance, public transit networks, and civic trade-offs.",
      "Fee: ₹649 per participant (Pay at venue upon arrival).",
      "Instant seat reservation via WhatsApp (+91 82371 32553) with immediate confirmation."
    ],
    highlights: [
      "Saturday Game Session Series · Part 1",
      "Date: Saturday, 05 Dec 2026 (4:00 PM – 6:00 PM)",
      "Duration: 2 Hours (4:00 PM to 6:00 PM)",
      "Venue: Quest Learning Center, Besant Nagar, Chennai",
      "Game: CITY RUNNERS (Livable Cities & Urban Governance)",
      "Small-cohort format for interactive systems play",
      "Fee: INR 649 / pax (Pay at venue upon arrival)",
      "Guided facilitation and systems debrief by Bharat Play"
    ],
    mapUrl: "https://maps.google.com/?q=Quest+Learning+Center+Besant+Nagar+Chennai",
    media: [
      {
        type: "image",
        url: "/cr.webp",
        title: "City Runners · Tabletop Game Board",
        caption: "Cooperative strategy game simulating livable cities & urban governance",
      },
      {
        type: "image",
        url: "/cr2.webp",
        title: "Interactive Classroom & Workshop Play",
        caption: "Multi-player table pods making collective city decisions",
      },
      {
        type: "image",
        url: "/events_media/serious_games_saturday/saturday_slide_1.jpg",
        title: "Screen-Free Community Play",
        caption: "Friends and families collaborating around physical serious games",
      },
      {
        type: "video",
        url: "/events_media/serious_games_saturday/saturday_video_1.mp4",
        poster: "/events_media/serious_games_saturday/saturday_slide_3.jpg",
        title: "Live Tabletop Gameplay",
        caption: "Participants making tactical moves and trade-offs",
      },
    ],
    status: "conducted",
  },

  // =========================================================================
  // 7. 12th Dec : CITY RUNNERS Public Session @ Time Café
  //    Saturday Game Session Series (Part 2) · 4:00 PM – 6:00 PM (2 Hours)
  //    Nungambakkam, Chennai · Fee: ₹649
  // =========================================================================
  {
    id: "city-runners-time-cafe-nungambakkam",
    date: "2026-12-12",
    formattedDate: "Saturday, 12 Dec 2026",
    time: "4:00 PM – 6:00 PM",
    title: "City Runners: Saturday Game Session Series @ Time Café",
    category: "Saturday Game Session Series",
    game: "CITY RUNNERS",
    venue: "Time Café, Nungambakkam",
    venueAddress: "Time Café, Nungambakkam, Chennai, Tamil Nadu 600024",
    city: "Chennai",
    capacity: "Limited Seats · Small Cohort",
    price: "INR 649 / pax",
    badge: "Saturday Series · Limited Seats",
    ageGroup: "Open for all ages (10+ recommended)",
    duration: "2 Hours (4:00 PM – 6:00 PM)",
    language: "English & Tamil",
    slots: [
      "4:00 PM – 6:00 PM",
    ],
    description: "Join Bharat Play for the second edition of our Saturday Game Session Series featuring CITY RUNNERS at Time Café, Nungambakkam. Experience our cooperative urban simulation tackling real-world civic challenges in a friendly cafe setting.",
    about: [
      "Bharat Play is running a public game session of CITY RUNNERS as part of our confirmed 2-Saturday Game Session Series.",
      "Date & Time: Saturday, 12 Dec 2026 · 4:00 PM – 6:00 PM (Duration: 2 hours).",
      "Venue: Time Café, Nungambakkam, Chennai.",
      "Small-cohort format to ensure deep collaboration, peer discussion, and hands-on systems facilitation.",
      "Game: CITY RUNNERS — A cooperative strategy game simulating participatory urban governance, public transit networks, and civic trade-offs.",
      "Fee: ₹649 per participant (Pay at venue upon arrival).",
      "Instant seat reservation via WhatsApp (+91 82371 32553) with immediate confirmation."
    ],
    highlights: [
      "Saturday Game Session Series · Part 2",
      "Date: Saturday, 12 Dec 2026 (4:00 PM – 6:00 PM)",
      "Duration: 2 Hours (4:00 PM to 6:00 PM)",
      "Venue: Time Café, Nungambakkam, Chennai",
      "Game: CITY RUNNERS (Livable Cities & Urban Governance)",
      "Small-cohort format for interactive systems play",
      "Fee: INR 649 / pax (Pay at venue upon arrival)",
      "Guided facilitation and systems debrief by Bharat Play"
    ],
    mapUrl: "https://maps.google.com/?q=Time+Cafe+Nungambakkam+Chennai",
    media: [
      {
        type: "image",
        url: "/cr.webp",
        title: "City Runners · Tabletop Game Board",
        caption: "Cooperative strategy game simulating livable cities & urban governance",
      },
      {
        type: "image",
        url: "/cr2.webp",
        title: "Interactive Classroom & Workshop Play",
        caption: "Multi-player table pods making collective city decisions",
      },
      {
        type: "image",
        url: "/events_media/serious_games_saturday/saturday_slide_1.jpg",
        title: "Screen-Free Community Play",
        caption: "Friends and families collaborating around physical serious games",
      },
      {
        type: "video",
        url: "/events_media/serious_games_saturday/saturday_video_1.mp4",
        poster: "/events_media/serious_games_saturday/saturday_slide_3.jpg",
        title: "Live Tabletop Gameplay",
        caption: "Participants making tactical moves and trade-offs",
      },
    ],
    status: "conducted",
  },
];

export function hasConfirmedVenueAndPrice(event: ScheduledEvent): boolean {
  const v = (event.venue || "").trim().toLowerCase();
  const p = (event.price || "").trim().toLowerCase();

  // Venue must be specified and not be a placeholder/TBA
  const hasNoVenue =
    !v ||
    v.includes("to be announced") ||
    v.includes("tba") ||
    v.includes("announced closer") ||
    v.includes("announced soon");

  // Price must be specified and not be a placeholder/TBA
  const hasNoPrice =
    !p ||
    p.includes("to be announced") ||
    p.includes("fee tba") ||
    p.includes("tba") ||
    p.includes("announced soon");

  return !hasNoVenue && !hasNoPrice;
}

/**
 * Parse an event's date and time string into a millisecond timestamp for chronological sorting.
 * Handles formats like:
 * - "4:00 PM – 6:00 PM"
 * - "4-6pm"
 * - "10:00 AM – 1:00 PM"
 * - "Full Weekend"
 */
export function parseEventDateTime(dateStr: string, timeStr: string): number {
  const baseDate = new Date(dateStr);
  let hours = 0;
  let minutes = 0;

  const match = (timeStr || "").match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (match) {
    hours = parseInt(match[1], 10);
    minutes = match[2] ? parseInt(match[2], 10) : 0;
    const meridian = match[3]?.toLowerCase();

    const hasPmLater = /pm/i.test(timeStr);
    const hasAmLater = /am/i.test(timeStr);

    if (meridian === "pm" || (!meridian && hasPmLater && hours < 12)) {
      if (hours < 12) hours += 12;
    } else if (meridian === "am" || (!meridian && hasAmLater && hours === 12)) {
      if (hours === 12) hours = 0;
    } else if (!meridian && hours < 8) {
      hours += 12;
    }
  }

  baseDate.setHours(hours, minutes, 0, 0);
  return baseDate.getTime();
}

/**
 * Returns today's date as YYYY-MM-DD in Asia/Kolkata (IST).
 */
export function getTodayISTDateString(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * Returns true once the event's endDate (or date) is strictly before referenceDateStr (YYYY-MM-DD).
 * Returns false when referenceDateStr is empty so prerendering stays deterministic.
 */
export function isEventPast(
  event: ScheduledEvent,
  referenceDateStr: string = ""
): boolean {
  if (!referenceDateStr) return false;
  const effectiveEndDate = event.endDate || event.date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveEndDate)) return false;
  return effectiveEndDate < referenceDateStr;
}

export function getUpcomingEvents(referenceDateStr: string = ""): ScheduledEvent[] {
  // Only return upcoming events with confirmed venue & price whose end date hasn't passed
  return EVENTS_DATA.filter(
    (e) =>
      e.status === "upcoming" &&
      hasConfirmedVenueAndPrice(e) &&
      !isEventPast(e, referenceDateStr)
  ).sort((a, b) => parseEventDateTime(a.date, a.time) - parseEventDateTime(b.date, b.time));
}

export function getConductedEvents(referenceDateStr: string = ""): ScheduledEvent[] {
  return EVENTS_DATA.filter(
    (e) =>
      e.status === "conducted" ||
      (e.status === "upcoming" && hasConfirmedVenueAndPrice(e) && isEventPast(e, referenceDateStr))
  ).sort((a, b) => parseEventDateTime(b.date, b.time) - parseEventDateTime(a.date, a.time));
}

export function getAllEvents(): ScheduledEvent[] {
  return [...EVENTS_DATA].sort(
    (a, b) => parseEventDateTime(a.date, a.time) - parseEventDateTime(b.date, b.time)
  );
}

export function getEventById(id: string): ScheduledEvent | undefined {
  /*
  if (id === "chennai-2050" || id === "chennai-2050-challenge" || id === "chennai-2050-innovation-challenge") {
    return EVENTS_DATA.find((e) => e.id === "chennai-2050-innovation-challenge");
  }
  */
  if (id === "city-runners-quest" || id === "quest-besant-nagar" || id === "quest") {
    return EVENTS_DATA.find((e) => e.id === "city-runners-quest-besant-nagar");
  }
  if (
    id === "city-runners-time-cafe" ||
    id === "time-cafe-nungambakkam" ||
    id === "time-cafe-kodambakkam" ||
    id === "city-runners-time-cafe-kodambakkam" ||
    id === "time-cafe"
  ) {
    return EVENTS_DATA.find((e) => e.id === "city-runners-time-cafe-nungambakkam");
  }
  if (id === "serious-games-on-saturdays") {
    return EVENTS_DATA.find((e) => e.id === "saturdays-4-social-games");
  }
  if (id === "special-saturdays-4-social-games") {
    return (
      EVENTS_DATA.find((e) => e.id === "childrens-day-play-workshop") ||
      EVENTS_DATA.find((e) => e.id === "special-saturdays-4-social-games")
    );
  }
  if (
    id === "city-runners-bangalore" ||
    id === "city-runners-workshop" ||
    id === "alliance-francaise-bangalore" ||
    id === "game4change-india-festival-2026"
  ) {
    return (
      EVENTS_DATA.find((e) => e.id === "city-runners-workshop-bangalore") ||
      EVENTS_DATA.find((e) => e.id === "game4change-india-festival-2026")
    );
  }
  return EVENTS_DATA.find((e) => e.id === id);
}

export function getAllEventIds(): string[] {
  const ids = EVENTS_DATA.map((e) => e.id);
  /*
  if (!ids.includes("chennai-2050")) {
    ids.push("chennai-2050");
  }
  */
  if (!ids.includes("serious-games-on-saturdays")) {
    ids.push("serious-games-on-saturdays");
  }
  if (!ids.includes("special-saturdays-4-social-games")) {
    ids.push("special-saturdays-4-social-games");
  }
  if (!ids.includes("city-runners-bangalore")) {
    ids.push("city-runners-bangalore");
  }
  if (!ids.includes("game4change-india-festival-2026")) {
    ids.push("game4change-india-festival-2026");
  }
  return ids;
}
