import React from 'react';
import { Trophy, MapPin, Award, Landmark, Cpu, ArrowRight } from 'lucide-react';
import { ACHIEVEMENTS_LIST } from '../data/achievementsData.js';
import './achievements.css';

function renderCardVisual(item, isFeatured) {
    if (item.imageType === 'photo' && item.image) {
        return (
            <img
                src={item.image}
                alt={item.imageAlt}
                className="ach-card-img"
                loading="lazy"
            />
        );
    }

    if (item.imageType === 'logo' && item.image) {
        return (
            <div className="ach-card-logo-stage">
                <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="ach-card-logo-img"
                    loading="lazy"
                />
            </div>
        );
    }

    return (
        <div className={`ach-card-emblem-stage ${isFeatured ? 'ach-card-emblem-stage--lg' : ''}`}>
            <div className="ach-card-emblem-icon">
                {item.id.includes('nvidia') ? <Cpu size={28} /> : <Landmark size={28} />}
            </div>
            <span className="ach-card-emblem-title">{item.emblemLabel || item.title}</span>
            {item.emblemSub && <span className="ach-card-emblem-sub">{item.emblemSub}</span>}
        </div>
    );
}

export default function AchievementsSection({ navigateTo }) {
    const isSingle = ACHIEVEMENTS_LIST.length === 1;

    const handleCardClick = (e, route) => {
        if (navigateTo) {
            e.preventDefault();
            navigateTo(route);
        }
    };

    return (
        <section id="achievements" className="ach-home-section">
            <div className="container">
                <div className="text-center section-header ach-home-header">
                    <div className="ach-eyebrow">
                        <Trophy size={14} />
                        <span>Recognition &amp; Achievements</span>
                    </div>
                    <h2 className="section-title">Our Milestones</h2>
                    <p className="section-subtitle">
                        At Vyoma Learning Systems Private Limited, our journey has been strengthened by national innovation platforms, prestigious government initiatives, and global technology ecosystems.
                    </p>
                </div>

                <div className={`ach-cards-grid ${isSingle ? 'ach-cards-grid--single' : ''}`}>
                    {ACHIEVEMENTS_LIST.map((item, idx) => {
                        const isLatestTop = idx === 0;
                        return (
                            <a
                                key={item.id}
                                href={item.route}
                                className={`ach-card ${isLatestTop ? 'ach-card--featured' : ''}`}
                                onClick={(e) => handleCardClick(e, item.route)}
                                aria-label={`${item.title} — View achievement details`}
                            >
                                <div className="ach-card-media">
                                    {renderCardVisual(item, isLatestTop)}
                                    <span className={`ach-card-badge ${isLatestTop ? 'ach-card-badge--latest' : ''}`}>
                                        <Award size={13} />
                                        <span>{item.badge}</span>
                                    </span>
                                </div>

                                <div className="ach-card-body">
                                    <span className="ach-card-event">{item.category}</span>
                                    <h3 className="ach-card-title">{item.title}</h3>
                                    {item.highlight && (
                                        <p className="ach-card-highlight">{item.highlight}</p>
                                    )}
                                    <p className="ach-card-summary">{item.summary}</p>

                                    <div className="ach-card-meta">
                                        {item.location && (
                                            <span className="ach-card-meta-pill">
                                                <MapPin size={14} />
                                                <span>{item.location}</span>
                                            </span>
                                        )}
                                        {item.product && (
                                            <span className="ach-card-meta-pill ach-card-meta-pill--accent">
                                                <span>{item.product}</span>
                                            </span>
                                        )}
                                    </div>

                                    <span className="ach-card-cta">
                                        <span>Read Full Details</span>
                                        <ArrowRight size={16} />
                                    </span>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
