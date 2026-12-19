export type ServiceCategory =
  | 'Portraits'
  | 'Weddings'
  | 'Video'
  | 'Products'
  | 'Brands'
  | 'Spaces';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  summary: string;
  sessionLength: string;
  locationOption: string;
  bestFor: string;
  included: string[];
  cameraSpec: string;
  image: string;
  samplePhotos: string[];
}

export interface GalleryFrame {
  id: string;
  category: ServiceCategory;
  title: string;
  caption: string;
  exif: string;
  image: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface StudioStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'portrait-sessions',
    category: 'Portraits',
    title: 'Portrait & Family Sessions',
    description:
      'Relaxed photo sessions with natural lighting so you feel comfortable and look like yourself.',
    summary:
      'We take time to help you feel at ease in front of the camera. Whether you need a fresh headshot, couple photos, or a family portrait, we guide your poses gently and capture real expressions.',
    sessionLength: '1 to 2 hours',
    locationOption: 'Studio or Outdoor',
    bestFor: 'Couples, families, and solo portraits',
    included: [
      'Pre-shoot chat to plan outfits and mood',
      'Relaxed, guided photo session',
      '30+ edited high-resolution photos',
      'Private online gallery to download and share',
    ],
    cameraSpec: 'Full-frame camera · Soft natural & studio light',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
    samplePhotos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: 'wedding-coverage',
    category: 'Weddings',
    title: 'Wedding Photo & Video',
    description:
      'Warm, honest coverage of your wedding day from quiet morning prep to the evening celebration.',
    summary:
      'We focus on the real moments—laughter, hugs, and small details—without getting in the way of your day. You get timeless photos and natural video you can enjoy for years.',
    sessionLength: 'Half day or full day',
    locationOption: 'Your wedding venue',
    bestFor: 'Weddings, engagements, and family celebrations',
    included: [
      'Timeline planning call before the big day',
      'Full coverage with two photographers',
      '300+ edited photos in natural color',
      'Online gallery ready for prints and sharing',
    ],
    cameraSpec: 'Dual full-frame cameras · Fast prime lenses',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    samplePhotos: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: 'brand-video',
    category: 'Video',
    title: 'Short Films & Brand Video',
    description:
      'Clear, well-lit 4K videos that tell your story and show people what you do.',
    summary:
      'From short social clips to founder stories, we handle lighting, sound, and editing in one place. We keep the filming process simple so you can speak naturally on camera.',
    sessionLength: 'Half day or full day',
    locationOption: 'Studio or your workplace',
    bestFor: 'Small businesses, creators, and local brands',
    included: [
      'Simple shot list and planning guide',
      '4K video filming with clear wireless audio',
      'Color editing, music, and clean titles',
      'Horizontal and vertical cuts for web and social',
    ],
    cameraSpec: '4K cinema camera · Clean wireless audio',
    image:
      'https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?auto=format&fit=crop&w=1200&q=85',
    samplePhotos: [
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: 'product-photography',
    category: 'Products',
    title: 'Product & Craft Photography',
    description:
      'Crisp, true-to-life photos of your products with clean studio lighting and simple styling.',
    summary:
      'Good product photos help customers trust what you make. We shoot watches, skincare, food, and handmade goods with careful lighting so textures and colors look accurate.',
    sessionLength: '2 to 4 hours',
    locationOption: 'In our studio',
    bestFor: 'Online shops, makers, and product launches',
    included: [
      'Simple background and prop styling',
      'Sharp detail and close-up product shots',
      'Clean color matching for true-to-life tones',
      'Web-ready and print-ready image files',
    ],
    cameraSpec: 'Macro studio lens · Controlled tabletop lighting',
    image:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=85',
    samplePhotos: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: 'brand-lookbooks',
    category: 'Brands',
    title: 'Fashion & Brand Lookbooks',
    description:
      'Clean, modern photos for clothing lines, creatives, and seasonal campaigns.',
    summary:
      'We work with designers and small teams to create a cohesive set of images for websites and social media. Every shoot is planned around your clothes, colors, and audience.',
    sessionLength: '3 to 5 hours',
    locationOption: 'Studio or Outdoor',
    bestFor: 'Clothing labels, artists, and creative teams',
    included: [
      'Mood board and lighting setup',
      'Live screen preview during the shoot',
      'Consistent color editing across all looks',
      'High-resolution files for web and print',
    ],
    cameraSpec: 'Studio strobe & daylight setup · 50mm & 85mm',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
    samplePhotos: [
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: 'interior-spaces',
    category: 'Spaces',
    title: 'Homes, Studios & Spaces',
    description:
      'Bright, balanced photos of homes, cafes, and workspaces taken in the best light of the day.',
    summary:
      'We capture rooms the way they feel in person—open, warm, and well-proportioned. We time each shoot for natural window light and straighten every wall and line.',
    sessionLength: '2 to 3 hours',
    locationOption: 'On-site at your space',
    bestFor: 'Architects, interior designers, cafes, and hosts',
    included: [
      'Best-light timing check before arrival',
      'Wide room views and close-up material details',
      'Balanced window light and true wall colors',
      '40+ edited images ready for listings or press',
    ],
    cameraSpec: 'Wide-angle lens · Natural & balanced fill light',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    samplePhotos: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    ],
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'frame-01',
    category: 'Brands',
    title: 'Soft Studio Portrait',
    caption: 'Warm single-light portrait taken in our main studio room.',
    exif: '85mm lens · Softbox light',
    image:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-02',
    category: 'Video',
    title: 'Evening Street Scene',
    caption: 'Short film frame captured just after rain using street lights.',
    exif: '4K Video · 24fps · 35mm lens',
    image:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-03',
    category: 'Weddings',
    title: 'Quiet Moment After Sunset',
    caption: 'A natural, unposed moment on the stone terrace after dinner.',
    exif: '50mm lens · Evening light',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-04',
    category: 'Products',
    title: 'Brushed Steel Watch Detail',
    caption: 'Close-up studio shot showing metal texture and clean reflections.',
    exif: '100mm Macro · Tabletop light',
    image:
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-05',
    category: 'Portraits',
    title: 'Window Light Sitting',
    caption: 'Simple, honest portrait lit only by our north-facing studio window.',
    exif: '85mm lens · Natural window light',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-06',
    category: 'Spaces',
    title: 'Sunlit Courtyard Room',
    caption: 'Morning sunlight across stone floors and clean timber lines.',
    exif: '24mm wide lens · Morning sun',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-07',
    category: 'Brands',
    title: 'Rooftop Golden Hour',
    caption: 'Warm late-afternoon light for an autumn clothing lookbook.',
    exif: '85mm lens · Golden hour',
    image:
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'frame-08',
    category: 'Video',
    title: 'Behind the Scenes',
    caption: 'Filming a short studio interview with soft overhead lighting.',
    exif: '4K Video · 35mm lens',
    image:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=85',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-01',
    stepNumber: '01',
    title: '1. Talk With Us',
    description:
      'Tell us what you are planning, who the photos or video are for, and when you need them.',
  },
  {
    id: 'step-02',
    stepNumber: '02',
    title: '2. Plan Your Shoot',
    description:
      'We pick the right date, location, and lighting together so everything feels easy on the day.',
  },
  {
    id: 'step-03',
    stepNumber: '03',
    title: '3. Relaxed Photo Session',
    description:
      'Show up and enjoy the session. We guide you gently through poses and handle every camera detail.',
  },
  {
    id: 'step-04',
    stepNumber: '04',
    title: '4. Fast Photo Delivery',
    description:
      'Receive your edited photos and videos in a private online gallery within 7 to 14 days.',
  },
];

export const STUDIO_STATS: StudioStat[] = [
  {
    id: 'stat-experience',
    value: '10+ Years',
    label: 'Experience',
    detail: 'Hands-on photo and video work for families and local brands',
  },
  {
    id: 'stat-shoots',
    value: '800+',
    label: 'Photo Shoots',
    detail: 'Portraits, weddings, products, and studio sessions completed',
  },
  {
    id: 'stat-quality',
    value: '4K',
    label: 'Photo & Video',
    detail: 'Sharp, natural-looking images and video ready for web or print',
  },
  {
    id: 'stat-open',
    value: '7 Days',
    label: 'Open Weekly',
    detail: 'Flexible morning, afternoon, and weekend booking times',
  },
];
