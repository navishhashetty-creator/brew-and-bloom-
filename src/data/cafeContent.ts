export const KEY_HIGHLIGHTS = [
  { label: 'Aesthetic Interiors', detail: 'Floral arches, sage booths & rattan seating' },
  { label: 'Wi-Fi & Charging', detail: 'High-speed fibre & power at study tables' },
  { label: 'Board Games', detail: 'Curated tabletop games for squad nights' },
  { label: 'Photo Booth', detail: 'Dedicated pastel floral backdrop corner' },
  { label: 'Themed Events', detail: 'Weekly open mics, art nights & socials' },
  { label: 'Inclusive Menus', detail: 'Veg (67) · Non-Veg (60) · Jain (51)' },
];

export const FOUNDER_STORY = {
  name: 'Navishha Shetty',
  role: 'Founder, Brew & Bloom Café',
  photo: '/src/assets/images/founder_navishha_shetty.png',
  quote:
    'I wanted to build a café where nobody at the table feels like an afterthought—where students can focus, creators can film in soft natural light, and Veg, Non-Veg, and Jain friends share one unforgettable spread.',
  bio: 'The creative mind behind Brew & Bloom, Navishha Shetty envisioned a modern, affordable, and inclusive café that brings together great food, aesthetic floral spaces, and meaningful social experiences.',
  nameMeaning: [
    {
      word: 'Brew',
      meaning: 'Warmth, slow mornings, and crafted beverages.',
    },
    {
      word: 'Bloom',
      meaning: 'Florals, creativity, friendships, and joyful growth.',
    },
  ],
  vision:
    'To become the city’s most loved youth lifestyle café where inclusive food, creative self-expression, and unhurried conversation thrive together.',
  mission:
    'Serve 178 thoughtfully crafted Vegetarian, Non-Vegetarian, and Jain dishes in an uplifting floral space powered by high-speed connectivity and warm service.',
};

export interface OfferItem {
  id: string;
  title: string;
  highlight: string;
  summary: string;
  eligibility: string;
  badgeNote: string;
}

export const OFFERS_SLIDES: OfferItem[] = [
  {
    id: 'student-discount',
    title: 'Student Discount',
    highlight: '15% OFF',
    summary:
      '15% savings across Vegetarian, Non-Vegetarian, and Jain menus with any valid student ID.',
    eligibility: 'Valid Student ID · Mon–Fri',
    badgeNote: 'Campus Favourite',
  },
  {
    id: 'group-combos',
    title: 'Group Combos',
    highlight: 'Up to 20% OFF',
    summary:
      'Pair The Bloom Sharing Platter with pastas, bowls, or starters for tables of four or more.',
    eligibility: 'Tables of 4+ guests · All week',
    badgeNote: 'Squad Saver',
  },
  {
    id: 'birthday-special',
    title: 'Birthday Special',
    highlight: 'Free Dessert*',
    summary:
      'Complimentary house dessert and personalised floral table card on your birthday week.',
    eligibility: 'Valid ID · Group visit',
    badgeNote: 'Celebration Perk',
  },
  {
    id: 'seasonal-offers',
    title: 'Seasonal Offers',
    highlight: 'Monthly Drops',
    summary:
      'Limited-edition floral drinks, festive fusion plates, and weekend specials every month.',
    eligibility: 'Updated monthly',
    badgeNote: 'Limited Run',
  },
  {
    id: 'creator-loyalty',
    title: 'Loyalty & Creator Collabs',
    highlight: 'Upcoming Perks',
    summary:
      'Rewards program for repeat café guests, study regulars, and local student creators.',
    eligibility: 'Proposed post-launch initiative',
    badgeNote: 'Proposed Program',
  },
];

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export const EXPERIENCE_FEATURES: ExperienceItem[] = [
  {
    id: 'photo-booth',
    number: '01',
    title: 'Floral Photo Booth Corner',
    description:
      'Blush plaster wall with glowing neon camera, cherry blossom arch, and instant Polaroids right beside the front window.',
    highlight: 'Zone B · Sunlit Window Wall',
  },
  {
    id: 'wifi-charging',
    number: '02',
    title: 'Free Wi-Fi & Power Outlets',
    description:
      'Fast Wi-Fi and table-side power sockets at every study and creator booth.',
    highlight: 'Zone C · Quiet Study Booths',
  },
  {
    id: 'board-games',
    number: '03',
    title: 'Board Games Library',
    description:
      'Borrow Jenga, Uno, Catan, chess, and prompt cards right to your table for free.',
    highlight: 'Zone C · Hangout Lounge',
  },
  {
    id: 'custom-cups',
    number: '04',
    title: 'Personalised Cups & Customisations',
    description:
      'Customise spice or sweetness and request hand-lettered notes or doodles on your cup.',
    highlight: 'Zone D · Brew Bar',
  },
  {
    id: 'themed-events',
    number: '05',
    title: 'Themed Community Nights',
    description:
      'Unplugged open mics, floral workshops, and weekly trivia nights.',
    highlight: 'Weekend Socials',
  },
  {
    id: 'music-lighting',
    number: '06',
    title: 'Acoustic Sound & Soft Light',
    description:
      'Low-fi morning focus tracks fading into warm indie playlists by evening.',
    highlight: 'All-Day Vibe',
  },
];

export interface CafeVideoReel {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
  duration: string;
}

export const CAFE_VIDEOS: CafeVideoReel[] = [
  {
    id: 'vid-cafe-tour',
    title: 'Full Brew & Bloom Walkthrough',
    subtitle: 'Entrance · Lounge · Photo Booth · Kitchen',
    src: '/videos/cafe-tour.mp4',
    poster: '/src/assets/images/hero_cafe_interior_1797405573078.jpg',
    duration: '0:15',
  },
  {
    id: 'vid-photo-booth',
    title: 'Floral Photo Booth & Lounge Reel',
    subtitle: 'Blush neon camera wall & Polaroid corner',
    src: '/videos/photo-booth-tour.mp4',
    poster: '/src/assets/images/photo_booth_corner_1797409163581.jpg',
    duration: '0:09',
  },
  {
    id: 'vid-kitchen',
    title: 'Signature Kitchen & Drinks Reel',
    subtitle: 'Pink Bloom Pasta · Seoul Bowl · Platter · Latte',
    src: '/videos/kitchen-specials.mp4',
    poster: '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
    duration: '0:11',
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Interiors & Vibe' | 'Photo Booth' | 'Signature Food' | 'Coffee & Treats';
  caption: string;
  image: string;
  aspectClass: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-photobooth',
    title: 'Floral Photo Booth Corner (Zone B)',
    category: 'Photo Booth',
    caption: 'Located beside our sunlit left window—blush plaster wall, glowing camera neon, Polaroid strip line, and pink instant camera.',
    image: '/src/assets/images/photo_booth_corner_1797409163581.jpg',
    aspectClass: '',
  },
  {
    id: 'gal-interior',
    title: 'Sunlit Floral Booths & Rattan Lounge',
    category: 'Interiors & Vibe',
    caption: 'Sage velvet booths, woven rattan chairs, and cascading pink blossoms.',
    image: '/src/assets/images/hero_cafe_interior_1797405573078.jpg',
    aspectClass: 'md:col-span-2',
  },
  {
    id: 'gal-games',
    title: 'Board Games & Study Nook',
    category: 'Interiors & Vibe',
    caption: 'Cozy sage armchairs with Jenga, card decks, and window light for study or hangouts.',
    image: '/src/assets/images/lounge_board_games_study_1797409163962.jpg',
    aspectClass: '',
  },
  {
    id: 'gal-exterior',
    title: 'Blossom Archway Entrance (Zone A)',
    category: 'Interiors & Vibe',
    caption: 'Sage arched doors framed by pink roses leading straight toward the Photo Booth and lounge.',
    image: '/src/assets/images/cafe_exterior_entrance_1797405575389.jpg',
    aspectClass: '',
  },
  {
    id: 'gal-coffee',
    title: 'Latte Art, Berry Waffle & Iced Cream',
    category: 'Coffee & Treats',
    caption: 'Morning table moments pairing artisanal brews with crisp berry waffles.',
    image: '/src/assets/images/cafe_coffee_waffle_1797405573099.jpg',
    aspectClass: '',
  },
  {
    id: 'gal-pasta',
    title: 'Pink Bloom Pasta',
    category: 'Signature Food',
    caption: 'Available across Vegetarian, Non-Vegetarian, and dedicated Jain preparations.',
    image: '/src/assets/images/signature_pink_pasta_1797405574288.jpg',
    aspectClass: '',
  },
  {
    id: 'gal-seoul',
    title: 'Cheesy Korean Seoul Bowl',
    category: 'Signature Food',
    caption: 'Rich Korean ramen finished with toasted sesame and bubbly golden cheese.',
    image: '/src/assets/images/signature_seoul_bowl_1797405572752.jpg',
    aspectClass: '',
  },
  {
    id: 'gal-platter',
    title: 'The Bloom Sharing Platter',
    category: 'Signature Food',
    caption: 'Loaded fries, nachos, steamed momos, and mozzarella sticks crafted for the table.',
    image: '/src/assets/images/signature_sharing_platter_1797405574409.jpg',
    aspectClass: '',
  },
];

export const CONTACT_INFO = {
  phone: '+91 91375 27534',
  email: 'hello@brewandbloomcafe.com',
  address: 'Juhu Tara Road, Mumbai 400049',
  hoursList: [
    { days: 'Mon – Thu', time: '8:00 AM – 10:00 PM' },
    { days: 'Fri', time: '8:00 AM – 11:00 PM' },
    { days: 'Sat – Sun', time: '8:00 AM – 12:00 AM' },
  ],
  hoursSummary: 'Mon–Thu: 8 AM – 10 PM · Fri: 8 AM – 11 PM · Sat–Sun: 8 AM – 12 AM',
  addressNote:
    'Proposed Mumbai flagship contact details and opening schedule from the final concept mockup; unit number will be confirmed at launch.',
  socialHandles: [
    { platform: 'Instagram', handle: '@brewandbloomcafe', href: '#contact' },
    { platform: 'Facebook', handle: 'Brew & Bloom Café', href: '#contact' },
    { platform: 'YouTube', handle: 'Brew & Bloom Studios', href: '#contact' },
  ],
};
