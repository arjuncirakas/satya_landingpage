import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-container">
                <div className="hero-content reveal">
                    <h1 className="hero-title">SATYA</h1>
                    <h2 className="hero-subtitle">
                        Site Analysis, Tracking & <span className="text-highlight">Yield Assessment</span>
                    </h2>
                    <p className="hero-description">
                        The Digital Governance & Execution Platform for Built Assets. <br />
                        <span className="hero-description-sub">A Proprietary Product of Cirakas Consulting</span>
                    </p>
                    <div className="hero-actions">
                        <button className="btn-satya">Start 30-Day Pilot</button>
                        <div className="hero-badge">
                            <svg className="badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="2" y1="12" x2="22" y2="12"></line>
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                            </svg>
                            <span>Built for APAC & India</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual reveal delay-300">
                    <div className="hero-card">
                        <div className="hero-card-bg"></div>
                        <h4 className="hero-card-title">SATYA Core System</h4>
                        <div className="hero-card-items">
                            <div className="hero-card-item">
                                <div className="hero-card-item-left">
                                    <svg className="item-icon orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="3" width="7" height="7"></rect>
                                        <rect x="14" y="3" width="7" height="7"></rect>
                                        <rect x="14" y="14" width="7" height="7"></rect>
                                        <rect x="3" y="14" width="7" height="7"></rect>
                                    </svg>
                                    <span>Strategic Planning</span>
                                </div>
                                <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="9,18 15,12 9,6"></polyline>
                                </svg>
                            </div>

                            <div className="hero-card-item active">
                                <div className="hero-card-item-left">
                                    <svg className="item-icon orange" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                                    </svg>
                                    <span>Site Reality Capture</span>
                                </div>
                                <div className="ping-dot"></div>
                            </div>

                            <div className="hero-card-item">
                                <div className="hero-card-item-left">
                                    <svg className="item-icon blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                                        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
                                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                                    </svg>
                                    <span>Finance / ERP Sync</span>
                                </div>
                                <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="9,18 15,12 9,6"></polyline>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
