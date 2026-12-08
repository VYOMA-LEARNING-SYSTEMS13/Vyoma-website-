import React, { useState, useEffect } from 'react';
import {
    Trophy,
    MapPin,
    Award,
    PartyPopper,
    Lightbulb,
    Layers,
    Rocket,
    Landmark,
    Cpu,
    Users,
    ArrowRight,
    Maximize2,
    X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { BUILDATHON_PHOTOS } from '../data/achievementsData.js';
import './achievements.css';

const revealVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: 'easeOut' },
    },
};

function RevealBlock({ children, className }) {
    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={revealVariants}
        >
            {children}
        </motion.div>
    );
}

const ACHIEVEMENT_PHOTOS = BUILDATHON_PHOTOS;

const STORY_PILLARS = [
    {
        num: '01',
        badgeClass: 'ach-story-num',
        icon: Award,
        title: 'Selected Among 26,000+ Participating Startups',
        text: 'Organized by Google DeepMind and Google Cloud in collaboration with ecosystem partners, the Google Startup Buildathon 2026 brought together over 26,000 participating startups competing across India.',
    },
    {
        num: '02',
        badgeClass: 'ach-story-num ach-story-num--purple',
        icon: Layers,
        title: 'The Winning Product: Curio by Vyoma',
        text: 'Vyoma Learning Systems emerged as a winner through its flagship product Curio—our AI-powered, immersive 3D and AR learning platform designed to help students visualize complex concepts deeply.',
    },
    {
        num: '03',
        badgeClass: 'ach-story-num ach-story-num--cyan',
        icon: Lightbulb,
        title: 'AI-Powered & Immersive Innovation',
        text: 'Combining intelligent tutoring, interactive 3D models, and performance insights, Curio moves education beyond passive memorization and turns challenging topics into engaging hands-on experiences.',
    },
    {
        num: '04',
        badgeClass: 'ach-story-num',
        icon: Rocket,
        title: 'National Milestone for Vyoma',
        text: 'Emerging as a winner at the Google Startup Buildathon 2026 marks a major milestone for Vyoma Learning Systems—strengthening our mission to build intelligent and immersive learning infrastructure.',
    },
];

export default function Achievements({ navigateTo }) {
    const [lightboxPhoto, setLightboxPhoto] = useState(null);

    useEffect(() => {
        const prevTitle = document.title;
        document.title = 'Recognition & Achievements | Vyoma Learning Systems';
        return () => {
            document.title = prevTitle;
        };
    }, []);

    useEffect(() => {
        if (!lightboxPhoto) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setLightboxPhoto(null);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [lightboxPhoto]);

    const handleExploreVyoma = (e) => {
        if (navigateTo) {
            e.preventDefault();
            navigateTo('/');
        }
    };

    return (
        <div className="achievements-page">
            {/* SECTION 1: HERO */}
            <section className="ach-hero">
                <div className="container ach-hero-grid">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <div className="ach-eyebrow">
                            <Trophy size={15} />
                            <span>Recognition &amp; Achievements</span>
                        </div>
                        <h1 className="ach-hero-title">
                            Building Innovation. Creating Impact.{' '}
                            <span className="ach-gradient-text">Earning Recognition.</span>
                        </h1>
                        <p className="ach-hero-subtitle">
                            At <strong>Vyoma Learning Systems Private Limited</strong>, we believe innovation is driven by the courage to solve real-world problems and the commitment to create meaningful impact.
                        </p>
                        <p className="ach-hero-lead-secondary">
                            Our journey has been strengthened by prestigious government initiatives, startup ecosystems, technology leaders, and national-level innovation platforms. These recognitions reflect our dedication to building transformative technology solutions and shaping the future of education.
                        </p>

                        <div className="ach-hero-meta">
                            <div className="ach-meta-chip">
                                <Users size={16} />
                                <span>26,000+ Startups</span>
                            </div>
                            <div className="ach-meta-chip ach-meta-chip--cyan">
                                <Award size={16} />
                                <span>Google Startup Buildathon 2026 – Winner</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="ach-hero-visual"
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
                    >
                        <div className="ach-hero-frame">
                            <div
                                className="ach-hero-img-wrap"
                                role="button"
                                tabIndex={0}
                                aria-label="View showcase photograph in full size"
                                style={{ cursor: 'pointer' }}
                                onClick={() =>
                                    setLightboxPhoto({
                                        src: ACHIEVEMENT_PHOTOS.showcase,
                                        title: 'Google Startup Buildathon 2026 Showcase',
                                        caption: 'Curio by Vyoma showcased at the Google DeepMind & Google Cloud Startup Buildathon in Bengaluru.',
                                    })
                                }
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setLightboxPhoto({
                                            src: ACHIEVEMENT_PHOTOS.showcase,
                                            title: 'Google Startup Buildathon 2026 Showcase',
                                            caption: 'Curio by Vyoma showcased at the Google DeepMind & Google Cloud Startup Buildathon in Bengaluru.',
                                        });
                                    }
                                }}
                            >
                                <img
                                    src={ACHIEVEMENT_PHOTOS.showcase}
                                    alt="Curio by Vyoma showcased at the Google Startup Buildathon 2026 in Bengaluru"
                                    className="ach-hero-img"
                                />
                            </div>
                            <div className="ach-hero-caption">
                                <span className="ach-hero-caption-title">Google Startup Buildathon 2026</span>
                                <span className="ach-hero-caption-tag">Curio by Vyoma</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* SECTION 2: LATEST FEATURED ACHIEVEMENT */}
            <section id="google-buildathon" className="ach-section ach-section--light">
                <div className="container">
                    <RevealBlock>
                        <div className="ach-featured-card">
                            <div
                                className="ach-featured-media"
                                role="button"
                                tabIndex={0}
                                aria-label="Enlarge Google Startup Buildathon 2026 winning stage photograph"
                                onClick={() =>
                                    setLightboxPhoto({
                                        src: ACHIEVEMENT_PHOTOS.stageWin,
                                        title: 'Google Startup Buildathon 2026 – Winner',
                                        caption: 'Vyoma Learning Systems, through its flagship product Curio, emerged as a winner among 26,000+ participating startups in Bengaluru.',
                                    })
                                }
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setLightboxPhoto({
                                            src: ACHIEVEMENT_PHOTOS.stageWin,
                                            title: 'Google Startup Buildathon 2026 – Winner',
                                            caption: 'Vyoma Learning Systems, through its flagship product Curio, emerged as a winner among 26,000+ participating startups in Bengaluru.',
                                        });
                                    }
                                }}
                            >
                                <img
                                    src={ACHIEVEMENT_PHOTOS.stageWin}
                                    alt="Vyoma team accepting the Google Startup Buildathon 2026 winner award for Curio in Bengaluru"
                                    className="ach-featured-img"
                                />
                                <span className="ach-photo-zoom-pill">
                                    <Maximize2 size={13} />
                                    <span>View Photo</span>
                                </span>
                            </div>

                            <div className="ach-featured-body">
                                <div className="ach-eyebrow ach-eyebrow--cyan">
                                    <Trophy size={15} />
                                    <span>Our Milestones • Latest</span>
                                </div>
                                <h2 className="ach-featured-title">Google Startup Buildathon 2026 – Winner</h2>
                                <p className="ach-featured-highlight">
                                    Recognized among 26,000+ participating startups
                                </p>
                                <p className="ach-featured-desc">
                                    Vyoma Learning Systems, through its flagship product <strong>Curio</strong>, emerged as a winner at the Google Startup Buildathon 2026, organized by Google DeepMind and Google Cloud in collaboration with ecosystem partners.
                                </p>
                                <p className="ach-featured-desc ach-featured-desc--last">
                                    Selected from a pool of over 26,000 startups, this achievement marks a significant milestone in our journey toward building AI-powered, immersive, and intelligent learning experiences.
                                </p>

                                <div className="ach-facts-grid">
                                    <div className="ach-fact-box">
                                        <div className="ach-fact-icon">
                                            <Layers size={17} />
                                        </div>
                                        <div>
                                            <span className="ach-fact-label">Winning Product</span>
                                            <span className="ach-fact-value">Curio (by Vyoma)</span>
                                        </div>
                                    </div>
                                    <div className="ach-fact-box">
                                        <div className="ach-fact-icon ach-fact-icon--purple">
                                            <Users size={17} />
                                        </div>
                                        <div>
                                            <span className="ach-fact-label">Scale</span>
                                            <span className="ach-fact-value">26,000+ Startups</span>
                                        </div>
                                    </div>
                                    <div className="ach-fact-box">
                                        <div className="ach-fact-icon ach-fact-icon--cyan">
                                            <MapPin size={17} />
                                        </div>
                                        <div>
                                            <span className="ach-fact-label">Location</span>
                                            <span className="ach-fact-value">Bengaluru, India</span>
                                        </div>
                                    </div>
                                    <div className="ach-fact-box">
                                        <div className="ach-fact-icon">
                                            <Award size={17} />
                                        </div>
                                        <div>
                                            <span className="ach-fact-label">Organized By</span>
                                            <span className="ach-fact-value">Google DeepMind &amp; Cloud</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </RevealBlock>
                </div>
            </section>

            {/* SECTION 3: OUR WINNING MOMENT */}
            <section className="ach-section">
                <div className="container">
                    <RevealBlock>
                        <div className="ach-section-header">
                            <div className="ach-eyebrow">
                                <PartyPopper size={15} />
                                <span>Our Winning Moment</span>
                            </div>
                            <h2 className="ach-section-title">Captured on Stage in Bengaluru</h2>
                            <p className="ach-section-subtitle">
                                Authentic moments from the Grand Finale ceremony as Curio by Vyoma emerged a winner among 26,000+ participating startups.
                            </p>
                        </div>

                        <div className="ach-gallery-grid">
                            <div
                                className="ach-gallery-card ach-gallery-card--cohort"
                                role="button"
                                tabIndex={0}
                                aria-label="View Grand Finale winning cohort photograph"
                                onClick={() =>
                                    setLightboxPhoto({
                                        src: ACHIEVEMENT_PHOTOS.cohort,
                                        title: 'Grand Finale Cohort — Bengaluru',
                                        caption: 'Winning teams standing together with their trophies at the Google Startup Buildathon 2026 finale.',
                                    })
                                }
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setLightboxPhoto({
                                            src: ACHIEVEMENT_PHOTOS.cohort,
                                            title: 'Grand Finale Cohort — Bengaluru',
                                            caption: 'Winning teams standing together with their trophies at the Google Startup Buildathon 2026 finale.',
                                        });
                                    }
                                }}
                            >
                                <div className="ach-gallery-media">
                                    <img
                                        src={ACHIEVEMENT_PHOTOS.cohort}
                                        alt="Winning teams holding their Google Startup Buildathon 2026 trophies on stage in Bengaluru"
                                        className="ach-gallery-img ach-gallery-img--cohort"
                                    />
                                    <span className="ach-photo-zoom-pill">
                                        <Maximize2 size={13} />
                                        <span>View Photo</span>
                                    </span>
                                </div>
                                <div className="ach-gallery-caption">
                                    <div>
                                        <h3>Grand Finale Winning Cohort</h3>
                                        <p>Winning teams together on stage during the Buildathon finale in Bengaluru.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                className="ach-gallery-card ach-gallery-card--trophy"
                                role="button"
                                tabIndex={0}
                                aria-label="View Startup Buildathon 2026 award trophy photograph"
                                onClick={() =>
                                    setLightboxPhoto({
                                        src: ACHIEVEMENT_PHOTOS.trophy,
                                        title: 'Google Startup Buildathon 2026 Trophy',
                                        caption: 'Official Startup Buildathon India 2026 winner trophy recognizing Curio by Vyoma.',
                                    })
                                }
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setLightboxPhoto({
                                            src: ACHIEVEMENT_PHOTOS.trophy,
                                            title: 'Google Startup Buildathon 2026 Trophy',
                                            caption: 'Official Startup Buildathon India 2026 winner trophy recognizing Curio by Vyoma.',
                                        });
                                    }
                                }}
                            >
                                <div className="ach-gallery-media">
                                    <img
                                        src={ACHIEVEMENT_PHOTOS.trophy}
                                        alt="Close-up of the Google Startup Buildathon India 2026 award trophy"
                                        className="ach-gallery-img ach-gallery-img--trophy"
                                    />
                                    <span className="ach-photo-zoom-pill">
                                        <Maximize2 size={13} />
                                        <span>View Photo</span>
                                    </span>
                                </div>
                                <div className="ach-gallery-caption">
                                    <div>
                                        <h3>Official Award Trophy</h3>
                                        <p>Google DeepMind &amp; Google Cloud Startup Buildathon India 2026.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </RevealBlock>
                </div>
            </section>

            {/* SECTION 4: THE STORY BEHIND CURIO'S WIN */}
            <section className="ach-section ach-section--light">
                <div className="container">
                    <RevealBlock>
                        <div className="ach-section-header">
                            <div className="ach-eyebrow ach-eyebrow--cyan">
                                <Layers size={15} />
                                <span>Behind The Milestone</span>
                            </div>
                            <h2 className="ach-section-title">The Story Behind Our Achievement</h2>
                            <p className="ach-section-subtitle">
                                How Curio—the flagship learning product of Vyoma—emerged as a winner among 26,000+ startups at the Google Startup Buildathon 2026.
                            </p>
                        </div>

                        <div className="ach-story-grid">
                            {STORY_PILLARS.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                    <article className="ach-story-card" key={item.num}>
                                        <div className="ach-story-card-top">
                                            <span className={item.badgeClass}>{item.num}</span>
                                            <div className="ach-story-icon">
                                                <IconComponent size={20} />
                                            </div>
                                        </div>
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                    </article>
                                );
                            })}
                        </div>
                    </RevealBlock>
                </div>
            </section>

            {/* SECTION 5: GOVERNMENT & GLOBAL INNOVATION ECOSYSTEM RECOGNITIONS */}
            <section className="ach-section">
                <div className="container">
                    <RevealBlock>
                        <div className="ach-section-header">
                            <div className="ach-eyebrow">
                                <Award size={15} />
                                <span>Ecosystem Recognitions</span>
                            </div>
                            <h2 className="ach-section-title">Government, Innovation &amp; Global Technology Support</h2>
                            <p className="ach-section-subtitle">
                                Supported by pioneering state government policies, innovation programs, and global AI technology ecosystems.
                            </p>
                        </div>

                        {/* Group 1: Government & Innovation Ecosystem Recognition */}
                        <div className="ach-eco-group">
                            <div className="ach-eco-group-header">
                                <Landmark size={18} />
                                <h3>Government &amp; Innovation Ecosystem Recognition</h3>
                            </div>

                            <div className="ach-eco-grid">
                                <article id="ssip-2-grantee" className="ach-eco-card">
                                    <div className="ach-eco-visual ach-eco-visual--logo">
                                        <img
                                            src="/images/partners/ssip.png"
                                            alt="SSIP 2.0 Gujarat Logo"
                                            className="ach-eco-logo"
                                        />
                                    </div>
                                    <div className="ach-eco-content">
                                        <span className="ach-eco-pill">Government of Gujarat</span>
                                        <h4>SSIP 2.0 Grantee</h4>
                                        <p>
                                            Supported under the Student Startup and Innovation Policy (SSIP 2.0), Government of Gujarat, for fostering innovation and entrepreneurship.
                                        </p>
                                    </div>
                                </article>

                                <article id="srujan-program-grantee" className="ach-eco-card">
                                    <div className="ach-eco-visual ach-eco-visual--emblem">
                                        <div className="ach-card-emblem-icon">
                                            <Landmark size={26} />
                                        </div>
                                        <span className="ach-card-emblem-title">SRUJAN</span>
                                        <span className="ach-card-emblem-sub">Innovation Program</span>
                                    </div>
                                    <div className="ach-eco-content">
                                        <span className="ach-eco-pill">Innovation Ecosystem</span>
                                        <h4>Srujan Program Grantee</h4>
                                        <p>
                                            Recognized and supported through the Srujan innovation ecosystem to advance our technology-driven initiatives.
                                        </p>
                                    </div>
                                </article>
                            </div>
                        </div>

                        {/* Group 2: Technology & Global Innovation Ecosystem */}
                        <div className="ach-eco-group ach-eco-group--next">
                            <div className="ach-eco-group-header ach-eco-group-header--cyan">
                                <Cpu size={18} />
                                <h3>Technology &amp; Global Innovation Ecosystem</h3>
                            </div>

                            <article id="nvidia-inception-program" className="ach-eco-card ach-eco-card--wide">
                                <div className="ach-eco-visual ach-eco-visual--logo">
                                    <img
                                        src="/images/partners/nvidia.png"
                                        alt="NVIDIA Inception Logo"
                                        className="ach-eco-logo"
                                    />
                                </div>
                                <div className="ach-eco-content">
                                    <span className="ach-eco-pill ach-eco-pill--cyan">Global AI Program</span>
                                    <h4>NVIDIA Inception Program</h4>
                                    <p>
                                        Part of NVIDIA Inception, a global program supporting startups building innovative AI and advanced technology solutions.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </RevealBlock>
                </div>
            </section>

            {/* SECTION 6: CLOSING SECTION */}
            <section className="ach-closing-section">
                <div className="container">
                    <RevealBlock>
                        <div className="ach-closing-card">
                            <div className="ach-closing-content">
                                <h2 className="ach-closing-title">Our Journey Continues</h2>
                                <p className="ach-closing-desc">
                                    Every recognition represents more than an achievement — it represents the trust, support, and encouragement that empower us to push boundaries.
                                </p>
                                <p className="ach-closing-desc ach-closing-desc--second">
                                    From government-backed innovation initiatives to recognition on a national technology platform, Vyoma remains committed to building impactful solutions through artificial intelligence, immersive technologies, and innovation.
                                </p>
                                <p className="ach-closing-highlight">We are just getting started.</p>
                                <a
                                    href="/"
                                    onClick={handleExploreVyoma}
                                    className="ach-closing-btn"
                                >
                                    <span>Explore Vyoma</span>
                                    <ArrowRight size={18} />
                                </a>
                            </div>
                        </div>
                    </RevealBlock>
                </div>
            </section>

            {/* Lightbox for inspecting uncropped event photographs */}
            {lightboxPhoto && (
                <div
                    className="ach-lightbox-overlay"
                    onClick={() => setLightboxPhoto(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxPhoto.title}
                >
                    <div
                        className="ach-lightbox-dialog"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="ach-lightbox-close"
                            onClick={() => setLightboxPhoto(null)}
                            aria-label="Close photo preview"
                        >
                            <X size={20} />
                        </button>
                        <img
                            src={lightboxPhoto.src}
                            alt={lightboxPhoto.title}
                            className="ach-lightbox-img"
                        />
                        <div className="ach-lightbox-caption">
                            <strong>{lightboxPhoto.title}</strong>
                            <span>{lightboxPhoto.caption}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
