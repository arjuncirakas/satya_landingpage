import React from 'react';
import './FinalCTA.css';

const FinalCTA = () => {
    return (
        <section className="cta-section">
            <div className="cta-container">
                <h2 className="cta-title">
                    Regain Control <br /> Of Your Portfolio.
                </h2>
                <div className="cta-buttons">
                    <button className="cta-btn-primary">Initiate Pilot</button>
                    <button className="cta-btn-secondary">Download Deck</button>
                </div>
            </div>
            <div className="cta-watermark">GOVERN</div>
        </section>
    );
};

export default FinalCTA;
