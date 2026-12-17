export type Ceremony = {
  name: string;
  note: string;
  icon: string;
  time?: string;
  highlight?: boolean;
};

export type ScheduleBlock = {
  time: string;
  label?: string;
  items: Ceremony[];
};

export const dayOne: ScheduleBlock[] = [
  {
    time: "Morning / Pre-Evening",
    items: [
      {
        name: "Vigneshwara Puja",
        note: "Invoking Lord Ganesha to remove all obstacles",
        icon: "🐘",
      },
      {
        name: "Punyahavachanam",
        note: "Purification of the place and family with sanctified water",
        icon: "💧",
      },
      {
        name: "Panchagavyam",
        note: "Sacred purification with five offerings from the cow",
        icon: "🐄",
      },
      {
        name: "Anugyai",
        note: "Seeking permission and blessings to begin the rituals",
        icon: "🙏",
      },
      {
        name: "Nandi",
        note: "Honouring the ancestors and seeking their blessings",
        icon: "🌿",
      },
      {
        name: "Prathima Abhishekam",
        note: "Holy bathing of the sacred idols",
        icon: "🛕",
      },
      {
        name: "Kalasa Sthapanam",
        note: "Installing the sacred water pots and invoking the deities",
        icon: "🏺",
      },
      {
        name: "Ekadasa Rudrabhishekam",
        note: "Elevenfold Rudra recitation and abhishekam to Lord Shiva",
        icon: "🔱",
      },
      {
        name: "Maha Ganapathi Homam",
        note: "Fire offering to Lord Ganesha",
        icon: "🔥",
      },
      {
        name: "Deeparadhana",
        note: "Worship with lamps",
        icon: "🪔",
      },
    ],
  },
  {
    time: "5:00 PM",
    items: [
      {
        name: "Navagraha Homam",
        note: "For the grace of the nine planets",
        icon: "🪐",
      },
      {
        name: "Maha Mrityunjaya Homam",
        note: "Prayer for health and long life",
        icon: "🕉️",
      },
      {
        name: "Sudarshana Homam",
        note: "For divine protection",
        icon: "☸️",
      },
      {
        name: "Purusha Sukta, Sukta & Durga Sukta Homams",
        note: "Vedic offerings for prosperity and protection",
        icon: "📿",
      },
      {
        name: "Dhanvantari Homam",
        note: "For good health and healing",
        icon: "🌱",
      },
      {
        name: "Sahasranama Archana",
        note: "Worship with a thousand divine names",
        icon: "🌸",
      },
      {
        name: "Dampathi Puja",
        note: "Honouring the couple as a divine pair",
        icon: "💑",
      },
    ],
  },
  {
    time: "8:30 PM",
    items: [
      {
        name: "Dinner Feast",
        note: "A festive dinner with family and friends",
        icon: "🍃",
      },
    ],
  },
];

export const dayTwo: ScheduleBlock[] = [
  {
    time: "7:30 AM",
    items: [
      {
        name: "Breakfast",
        note: "Begin the auspicious day together",
        icon: "☕",
      },
      {
        name: "Janma Nakshatra Homam",
        note: "For the birth star",
        icon: "⭐",
      },
      {
        name: "Ayushya Homam",
        note: "For a long and healthy life",
        icon: "🌳",
      },
      {
        name: "Santhi Homam",
        note: "For peace and harmony",
        icon: "🕊️",
      },
    ],
  },
  {
    time: "9:00 AM",
    items: [
      { name: "Go Puja", note: "Worship of the sacred cow", icon: "🐄" },
      {
        name: "Surya Namaskaram",
        note: "Salutations to the Sun God",
        icon: "🌅",
      },
      {
        name: "Pratah Kala Puja",
        note: "The morning worship",
        icon: "🔔",
      },
      {
        name: "Maha Deeparadhana",
        note: "Grand worship with lamps",
        icon: "🪔",
      },
    ],
  },
  {
    time: "10:45 AM",
    items: [
      {
        name: "Maha Purnahuti",
        note: "The grand concluding offering to the sacred fire",
        icon: "🔥",
      },
    ],
  },
  {
    time: "11:30 AM",
    items: [
      {
        name: "Kalasa Theerthabhishekam",
        note: "The couple is bathed with the sanctified kalasa water",
        icon: "🏺",
      },
    ],
  },
  {
    time: "1:00 PM – 2:00 PM",
    label: "Mesha Lagnam – Main Muhurtham",
    items: [
      {
        name: "Suvarna Bandhana Mangalya Dharanam Muhurtham",
        note: "The sacred golden mangalyam is tied once again",
        icon: "💛",
        highlight: true,
      },
      {
        name: "Mangala Harathi",
        note: "Auspicious harathi for the couple",
        icon: "🪔",
        highlight: true,
      },
      {
        name: "Mahasirvadam",
        note: "Grand Vedic blessings",
        icon: "🙌",
        highlight: true,
      },
    ],
  },
  {
    time: "1:30 PM",
    items: [
      {
        name: "Lunch Feast",
        note: "A traditional celebratory lunch",
        icon: "🍌",
      },
    ],
  },
];

export const galleryPhotos = [
  { src: "/photos/parents-01.jpg", alt: "A. Venkataraman and V. Rajeswari" },
  { src: "/photos/parents-02.jpg", alt: "A. Venkataraman and V. Rajeswari" },
  { src: "/photos/parents-03.jpg", alt: "A. Venkataraman and V. Rajeswari" },
  { src: "/photos/parents-04.jpg", alt: "A. Venkataraman and V. Rajeswari" },
  { src: "/photos/parents-05.jpg", alt: "A. Venkataraman and V. Rajeswari" },
];
export const VENUE = {
  name: "S.V. Venkatachalam Chettiar Thirumana Mandapam",
  address: [
    "Nainamalai Adivaram",
    "Minnampalli",
    "Namakkal District",
    "Tamil Nadu",
  ],
  mapsUrl: "https://maps.app.goo.gl/hkMsrruqsj6SZVzB7",
  whatsapp:
    "https://wa.me/917084892461?text=Hello%2C%20I%20want%20a%20digital%20invitation",
};

export const COUNTDOWN_TARGET = "2026-12-21T07:30:00+05:30";

export const SHLOKA_LINES = [
  "Om Shri Ganeshaaya Namaha",
  "Vakratunda Mahakaya, Suryakoti Samaprabha.",
  "Nirvighnam Kuru Me Deva, Sarvakaryeshu Sarvada.",
];
