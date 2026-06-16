export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  client: string;
  category: string;
  coverImage: string;
  heroImage: string;
  description: string;
  brief: string;
  idea: string;
  execution: string;
  gallery: { src: string; caption: string }[];
  credits?: { role: string; name: string }[];
  tags: string[];
  color: string;
};

export const projects: Project[] = [
  {
    slug: 'tau-foods',
    title: 'Tau Foods',
    subtitle: 'E-commerce platform & brand experience',
    year: '2024',
    role: 'UI / UX Designer',
    client: 'Tau Foods',
    category: 'UI/UX · Product Design',
    coverImage:
      'https://static.wixstatic.com/media/bd194a_09ffd087c44f40d3b2a1a0b8457a6191~mv2.png/v1/fill/w_1161,h_10394,al_c,q_95,usm_0.66_1.00_0.01,enc_avif,quality_auto/Tau%20Foods%20Portfolio%20WIP3-01.png',
    heroImage: '/images/papi-hero.jpg',
    description:
      'A UI/UX case study for Tau Foods — an e-commerce brand that believes in the fact that food should be affordable for all.',
    brief:
      'Tau Foods approached us to reimagine their online grocery experience. The mandate was clear: build a shopping experience that felt premium yet accessible, removed friction from weekly grocery runs, and stayed true to a brand mission of affordable quality food for every household.',
    idea:
      'We designed a mobile-first shopping flow that treats affordability as a feature, not an afterthought. Smart bundles, transparent pricing, and a visual language that feels warm and honest — not cheap.',
    execution:
      'From competitive audits through high-fidelity prototypes, we crafted the full e-commerce system: onboarding, product discovery, a streamlined cart, and a checkout that surfaces delivery windows and value cues without overwhelming the user.',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=80',
        caption: 'Product discovery — warm, editorial card system',
      },
      {
        src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80',
        caption: 'Checkout flow — transparent pricing, fewer steps',
      },
      {
        src: 'https://images.unsplash.com/photo-1543168256-418811576931?w=1400&q=80',
        caption: 'Mobile-first cart and bundle logic',
      },
    ],
    credits: [
      { role: 'Art Direction', name: 'Papi Raborife' },
      { role: 'UI/UX Design', name: 'Papi Raborife' },
      { role: 'Brand Strategy', name: 'Tau Foods In-house' },
    ],
    tags: ['UI Design', 'UX Research', 'E-commerce', 'Mobile First'],
    color: '#c9683a',
  },
  {
    slug: 'sars-friends-and-taxes',
    title: 'SARS — Friends & Taxes',
    subtitle: 'Television commercial for the 2019 tax season',
    year: '2019',
    role: 'Art Director',
    client: 'South African Revenue Service',
    category: 'Art Direction · TV Commercial',
    coverImage: '/images/project-sars.jpg',
    heroImage: '/images/papi-hero.jpg',
    description:
      'A fresh and vibrant TV advert for the SARS 2019 tax season, highlighting the convenience and speed of the SARS mobi app.',
    brief:
      'Create a fresh and vibrant TV advert for SARS 2019 tax season. The advert had to punt the newest way to file your returns — the SARS Mobi App.',
    idea:
      'Build a TV advert that plays to the strengths of the app itself: convenience and speed of processing. No paperwork, no queues, no stress — just a phone and a few taps.',
    execution:
      'We cast relatable South African talent in everyday settings, contrasting the old paperwork nightmare with the new frictionless mobile experience. Vibrant grade, punchy edit, honest performances.',
    gallery: [
      {
        src: '/images/project-sars.jpg',
        caption: 'Key visual — filing from your couch',
      },
      {
        src: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1400&q=80',
        caption: 'The SARS Mobi App UI hero',
      },
      {
        src: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1400&q=80',
        caption: 'On-set during the TVC shoot',
      },
    ],
    credits: [
      { role: 'Art Director', name: 'Papi Raborife' },
      { role: 'Copy Writer', name: 'Pakamani Mancyotwa' },
      { role: 'Production Company', name: 'Oglivy Johannesburg' },
    ],
    tags: ['Art Direction', 'TVC', 'Advertising', 'Public Sector'],
    color: '#1e7a3f',
  },
  {
    slug: 'vodacom-ready-business',
    title: 'Vodacom — Ready Business',
    subtitle: 'Integrated monopoly-themed campaign for SMEs',
    year: '2018',
    role: 'Art Director',
    client: 'Vodacom',
    category: 'Art Direction · Integrated Campaign',
    coverImage: '/images/project-vodacom.jpg',
    heroImage: '/images/papi-hero.jpg',
    description:
      'Monopoly-inspired campaign linking SMMEs from townships to suburbs — connecting every player on the board through Vodacom Ready Business.',
    brief:
      'Vodacom wanted to tap into the start-up market and find a way to link SOHOs and SMEs through their Ready Business offering.',
    idea:
      'Monopoly. Everyone in the game is linked — from the townships to the suburbs — and that is exactly what Ready Business does: it links you to your everyday user, wherever you are on the board.',
    execution:
      'Magazine print, out-of-home, social content and in-mall activations. The Monopoly Hat, Shoe and Car became symbolic totems for ambition, movement and arrival — photographed as beautiful still-life objects with a luxurious, editorial finish.',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1610735118407-8111f5eaa0be?w=1400&q=80',
        caption: 'Monopoly Magazine Print — the board as metaphor',
      },
      {
        src: '/images/project-vodacom.jpg',
        caption: 'Monopoly Hat — Dress up your dreams',
      },
      {
        src: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=1400&q=80',
        caption: 'Monopoly Car — Start your dream, rev your ambition',
      },
      {
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=80',
        caption: 'Mall Activation — scan the board and discover a business',
      },
    ],
    credits: [
      { role: 'Art Director', name: 'Papi Raborife' },
      { role: 'Copy Writer', name: 'Vodacom Creative Team' },
      { role: 'Photography', name: 'In-house Studio' },
    ],
    tags: ['Art Direction', 'Campaign', 'Print', 'Activation', 'Telecoms'],
    color: '#d8232a',
  },
  {
    slug: 'nandos-boujee-bowl',
    title: "Nando's — Boujee Bowl",
    subtitle: 'Youth-facing campaign with fire',
    year: '2023',
    role: 'Art Director',
    client: "Nando's",
    category: 'Art Direction · Campaign',
    coverImage: '/images/project-nandos.jpg',
    heroImage: '/images/papi-hero.jpg',
    description:
      "A new product campaign for Nando's that speaks to youth culture — cool, confident, and always with some fire.",
    brief:
      "With the Boujee Bowl, Nando's wanted something new that could appeal to the youth in a cool way without being political — since the brand positioning is always political with some fire.",
    idea:
      'Celebrate the bowl itself as a cultural object — boujee, beautiful, unapologetically flavour-forward. Let the food and the attitude do the talking.',
    execution:
      'Mouth-watering food photography paired with bold, irreverent typography. Colour palette pulled from the PERi-PERi flame. Rolled out across social, in-store and digital.',
    gallery: [
      {
        src: '/images/project-nandos.jpg',
        caption: 'Hero food shot — Boujee Bowl with flame',
      },
      {
        src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400&q=80',
        caption: 'Social asset — bold type, bold flavour',
      },
      {
        src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1400&q=80',
        caption: 'Campaign colour system',
      },
    ],
    credits: [
      { role: 'Art Director', name: 'Papi Raborife' },
      { role: 'Client', name: "Nando's South Africa" },
    ],
    tags: ['Art Direction', 'Food', 'Social', 'Youth Marketing'],
    color: '#e8a33d',
  },
  {
    slug: 'cornetto-culture',
    title: 'Cornetto — Culture',
    subtitle: 'Pro-active UI/UX concept for Cornetto Ice Cream',
    year: '2023',
    role: 'UI/UX Designer & Illustrator',
    client: 'Cornetto',
    category: 'UI/UX · Illustration',
    coverImage:
      'https://static.wixstatic.com/media/bd194a_1dac19065f3b4ae5bf85c8feb5624c69~mv2.png/v1/fill/w_1177,h_6499,al_c,q_95,usm_0.66_1.00_0.01,enc_avif,quality_auto/Cornetto%20Culture%20UI%20%5Bwip%202%5D-03.png',
    heroImage: '/images/papi-hero.jpg',
    description:
      'A pro-active UI/UX idea for Cornetto Ice Cream — showing skills in both UI design and illustration.',
    brief:
      'A self-initiated reimagining of how a youthful ice cream brand could live digitally — part music culture platform, part interactive product experience.',
    idea:
      'Ice cream and summer culture belong together. We designed a platform where music, moments and cone meet — colourful, social, shareable.',
    execution:
      'Custom illustration paired with a vibrant, motion-forward UI system. The prototype explores audio integration, shareable moments, and an unconventional scroll pattern that feels as playful as the product.',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=1400&q=80',
        caption: 'Custom illustration — brand world',
      },
      {
        src: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1400&q=80',
        caption: 'Home screen concept',
      },
      {
        src: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=1400&q=80',
        caption: 'Social share flow',
      },
    ],
    credits: [
      { role: 'UI / UX Design', name: 'Papi Raborife' },
      { role: 'Illustration', name: 'Papi Raborife' },
    ],
    tags: ['UI Design', 'Illustration', 'Concept', 'FMCG'],
    color: '#d34c8e',
  },
];
