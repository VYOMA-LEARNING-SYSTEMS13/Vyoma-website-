export const SITE_URL = 'https://www.vyomalearn.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const ROUTE_META = {
  '/': {
    title: 'Vyoma Learning Systems | AI-Powered Immersive Learning Platform',
    description:
      'Discover Vyoma Learning Systems Pvt. Ltd., an Ahmedabad-based EdTech ecosystem transforming education through AI-powered personalized learning, interactive 3D models, AR/VR experiences, and STEM simulations.',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Vyoma Learning Systems — AI-Powered Immersive Learning Platform',
  },
  '/our-story': {
    title: 'Our Story | Vyoma Learning Systems Pvt. Ltd.',
    description:
      'Learn about Vyoma Learning Systems Pvt. Ltd., our mission to transform education through AI, AR/VR, and interactive STEM, and the team behind Curio Jr., Curio, and Vibe in Ahmedabad, Gujarat.',
    canonical: `${SITE_URL}/our-story`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Vyoma Learning Systems — Our Story',
  },
  '/achievements': {
    title: 'Recognition & Achievements | Vyoma Learning Systems',
    description:
      'Explore Vyoma Learning Systems milestones, including Curio winning the Google Startup Buildathon 2026 among 26,000+ startups, SSIP 2.0 Grantee, i-Hub Srujan Program Grantee, and NVIDIA Inception Program.',
    canonical: `${SITE_URL}/achievements`,
    ogType: 'website',
    ogImage: `${SITE_URL}/images/achievements/WhatsApp%20Image%202026-12-08%20at%201.41.55%20PM.jpeg`,
    ogImageAlt: 'Curio by Vyoma winning at Google Startup Buildathon 2026',
  },
};

export function getMetaForPath(pathname = '/') {
  const normalized = pathname.replace(/\/$/, '') || '/';
  if (normalized.startsWith('/achievements/')) {
    return ROUTE_META['/achievements'];
  }
  return ROUTE_META[normalized] || ROUTE_META['/'];
}
