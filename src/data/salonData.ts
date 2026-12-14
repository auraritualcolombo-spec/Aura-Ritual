export const BOOKING_URL = 'https://share.google/O2ieieo8Z1Vzqhncx';

export const MEDIA = {
  logo: '/media/logo.jpeg',
  heroVideo: '/media/hero_media.mp4',
  stylingStations: '/media/styling_stations.jpeg',
  auraWall: '/media/aura_wall.jpeg',
  polishWall: '/media/polish_wall.jpeg',
  salonTour1: '/media/salon_tour_1.mp4',
  salonTour2: '/media/salon_tour_2.mp4',
  mainFilm: '/media/aura_main_video.mp4',
  erangaPortrait: '/media/eranga-wijayasinghe.jpg',
  geethPortrait: '/media/geeth-peter.jpg',
} as const;

export interface RitualPillar {
  no: string;
  title: string;
  items: string[];
}

export const RITUAL_PILLARS: RitualPillar[] = [
  {
    no: '01',
    title: 'Hair Rituals',
    items: [
      'Precision cuts & styling',
      'Colour, highlights & balayage',
      'Keratin & spa treatments',
      'Blow-dry & occasion styling',
    ],
  },
  {
    no: '02',
    title: 'Nail Rituals',
    items: [
      'Classic & gel manicures',
      'Luxe pedicures',
      'Nail art & extensions',
      'Hand & foot spa',
    ],
  },
  {
    no: '03',
    title: 'Beauty Rituals',
    items: [
      'Facials & cleanups',
      'Threading & waxing',
      'Grooming for him',
      'Bridal & party makeup',
    ],
  },
];

export interface MenuSubSection {
  name: string;
  items: string[];
  note?: string;
}

export interface MenuCategory {
  id: string;
  group: 'Women' | 'Men';
  title: string;
  sections: MenuSubSection[];
  note?: string;
}

export const SERVICE_MENU: MenuCategory[] = [
  {
    id: 'women-hair',
    group: 'Women',
    title: 'Hair',
    sections: [
      {
        name: 'Cut & Style',
        items: [
          "Women's Cut & Style",
          'Blow Dry',
          'Up Hair Styles',
          'Hair Perms / Relaxers',
        ],
      },
      {
        name: 'Treatments',
        items: [
          'Oil Massage',
          'Conditioner Treatment',
          'Keratin Treatment',
          'Botox Treatment',
        ],
      },
      {
        name: 'Colour',
        items: [
          'Single Process Colour',
          'Full Head Colour',
          'Few Highlights',
          'Full Highlights',
        ],
      },
    ],
  },
  {
    id: 'women-nails',
    group: 'Women',
    title: 'Nails',
    sections: [
      {
        name: 'Hands & Feet',
        items: [
          'Cut & File',
          'Mini Manicure',
          'Mini Pedicure',
          'Manicure',
          'Pedicure',
          'Almond Manicure',
          'Almond Pedicure',
          'Gel Manicure',
          'Gel Pedicure',
          'Powder Colour',
          'Temporary Nails with Powder',
          'Acrylic Nails',
          'Gel Nails',
        ],
      },
    ],
  },
  {
    id: 'women-skin-beauty',
    group: 'Women',
    title: 'Skin & Beauty',
    sections: [
      {
        name: 'Sothys Facials',
        items: [
          'Basic Clean Up',
          'Basic Facial',
          'Seasonal Facial',
          'Youth Facial',
        ],
      },
      {
        name: 'Brows, Lashes & Beauty',
        items: ['Eyelash Extensions', 'Microblading'],
      },
    ],
    note: 'Selected advanced treatments may require a consultation before the appointment.',
  },
  {
    id: 'women-waxing-threading',
    group: 'Women',
    title: 'Waxing & Threading',
    sections: [
      {
        name: 'Face',
        items: ['Eyebrows', 'Upper Lip', 'Cheeks', 'Sideburns'],
        note: 'Wax or threading',
      },
      {
        name: 'Body',
        items: [
          'Underarms',
          'Stomach',
          'Bikini Line',
          'Half Arms',
          'Full Arms',
          'Half Legs',
          'Full Legs',
          'Brazilian + Bikini',
        ],
      },
    ],
  },
  {
    id: 'men-grooming',
    group: 'Men',
    title: 'Hair & Grooming',
    sections: [
      {
        name: 'Hair',
        items: [
          "Kids' Haircut",
          "Men's Cut & Style + Beard",
          "Men's Hair Colour",
          "Men's Beard Colour",
          'Oil Massage',
        ],
      },
      {
        name: 'Waxing',
        items: ['Underarms', 'Shoulders', 'Chest', 'Back', 'Arms'],
      },
    ],
    note: 'A refined grooming experience designed around personal attention, detail and comfort.',
  },
];

export interface GalleryItem {
  id: string;
  type: 'video' | 'image';
  src: string;
  alt: string;
  caption: string;
}

export const SPACE_GALLERY: GalleryItem[] = [
  {
    id: 'tour-2',
    type: 'video',
    src: MEDIA.salonTour2,
    alt: 'Aura Ritual interior sanctuary walkthrough',
    caption: 'The Sanctuary — Deep botanicals & warm lighting',
  },
  {
    id: 'aura-wall',
    type: 'image',
    src: MEDIA.auraWall,
    alt: 'Tropical nail wall with gold lettering',
    caption: 'Tropical nail lounge with signature gold lettering',
  },
  {
    id: 'polish-wall',
    type: 'image',
    src: MEDIA.polishWall,
    alt: 'Illuminated nail colour shelves',
    caption: 'Curated, illuminated nail colour library',
  },
  {
    id: 'tour-1',
    type: 'video',
    src: MEDIA.salonTour1,
    alt: 'Aura Ritual styling and treatment spaces',
    caption: 'Inside the styling & treatment suite',
  },
  {
    id: 'hero-highlight',
    type: 'video',
    src: MEDIA.mainFilm,
    alt: 'Aura Ritual signature salon highlight reel',
    caption: 'Aura Ritual Highlight — Atmosphere & Craft',
  },
];

export interface ClientReview {
  id: string;
  author: string;
  badge?: string;
  timeAgo: string;
  quote: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'mala-trissette',
    author: 'Mala Trissette',
    timeAgo: '3 weeks ago',
    quote:
      'I had such a lovely pedicure experience at Aura Ritual. Geeth and the team were warm, attentive and professional.',
  },
  {
    id: 'marie',
    author: 'Marie',
    badge: 'Local Guide',
    timeAgo: '2 weeks ago',
    quote:
      'I had the most amazing manicure at Aura! Everyone was so lovely and welcoming, and I immediately felt comfortable.',
  },
  {
    id: 'recent-facial',
    author: 'Google Guest',
    timeAgo: '2 days ago',
    quote:
      'What fabulous service and treatments Geeth and Indran had to offer at their wonderful salon! I had an incredible facial.',
  },
  {
    id: 'indu-nihal',
    author: 'Indu Nihal',
    timeAgo: '1 week ago',
    quote:
      'Considering my age I had the best service from here for my skin, hair and nails — the knowledge and professional service Geeth provides is amazing. Will visit for sure.',
  },
];
