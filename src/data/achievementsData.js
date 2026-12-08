export const BUILDATHON_PHOTOS = {
    showcase: '/images/achievements/WhatsApp Image 2026-12-08 at 1.41.56 PM (2).jpeg',
    stageWin: '/images/achievements/WhatsApp Image 2026-12-08 at 1.41.55 PM.jpeg',
    cohort: '/images/achievements/WhatsApp Image 2026-12-08 at 1.41.57 PM.jpeg',
    trophy: '/images/achievements/WhatsApp Image 2026-12-08 at 1.41.56 PM (1).jpeg',
};

/**
 * Ordered from latest to earliest. Prepend new achievement objects at index 0
 * so the latest achievement always renders first on top.
 */
export const ACHIEVEMENTS_LIST = [
    {
        id: 'google-buildathon',
        route: '/achievements',
        category: 'National Innovation Platform',
        badge: 'Winner • 26,000+ Startups',
        event: 'Google DeepMind & Google Cloud • Bengaluru',
        title: 'Google Startup Buildathon 2026 – Winner',
        highlight: 'Recognized among 26,000+ participating startups',
        summary:
            'Vyoma Learning Systems, through its flagship product Curio, emerged as a winner at the Google Startup Buildathon 2026, organized by Google DeepMind and Google Cloud in collaboration with ecosystem partners.',
        details:
            'Selected from a pool of over 26,000 startups, this achievement marks a significant milestone in our journey toward building AI-powered, immersive, and intelligent learning experiences.',
        location: 'Bengaluru, India',
        product: 'Curio (Flagship Product)',
        image: BUILDATHON_PHOTOS.stageWin,
        imageAlt: 'Team receiving the award as Curio by Vyoma emerged a winner at Google Startup Buildathon 2026',
        imageType: 'photo',
    },
    {
        id: 'ssip-2-grantee',
        route: '/achievements#ssip-2-grantee',
        category: 'Government & Innovation Ecosystem',
        badge: 'Government of Gujarat',
        event: 'Policy & Grant Support',
        title: 'SSIP 2.0 Grantee',
        summary:
            'Supported under the Student Startup and Innovation Policy (SSIP 2.0), Government of Gujarat, for fostering innovation and entrepreneurship.',
        location: 'Gujarat, India',
        image: '/images/partners/ssip.png',
        imageAlt: 'Student Startup and Innovation Policy (SSIP 2.0) logo',
        imageType: 'logo',
    },
    {
        id: 'srujan-program-grantee',
        route: '/achievements#srujan-program-grantee',
        category: 'Government & Innovation Ecosystem',
        badge: 'Ecosystem Grant',
        event: 'Innovation Ecosystem Support',
        title: 'Srujan Program Grantee',
        summary:
            'Recognized and supported through the Srujan innovation ecosystem to advance our technology-driven initiatives.',
        location: 'India',
        image: null,
        imageAlt: 'Srujan Program Grantee recognition emblem',
        imageType: 'emblem',
        emblemLabel: 'SRUJAN',
        emblemSub: 'Innovation Program',
    },
    {
        id: 'nvidia-inception-program',
        route: '/achievements#nvidia-inception-program',
        category: 'Technology & Global Innovation Ecosystem',
        badge: 'Global AI Program',
        event: 'Global Technology Ecosystem',
        title: 'NVIDIA Inception Program',
        summary:
            'Part of NVIDIA Inception, a global program supporting startups building innovative AI and advanced technology solutions.',
        location: 'Global',
        image: '/images/partners/nvidia.png',
        imageAlt: 'NVIDIA Inception Program logo',
        imageType: 'logo',
    },
];
