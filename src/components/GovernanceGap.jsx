import React from 'react';
import './GovernanceGap.css';

const GovernanceGap = () => {
    const issues = [
        {
            title: "Systemic Opacity",
            description: "Leadership lacks real-time visibility across sites, relying on sanitized reports rather than ground truth."
        },
        {
            title: "Fragmented Silos",
            description: "Critical project data is trapped in too many Excel sheets and WhatsApp groups, preventing unified analysis."
        },
        {
            title: "Material Leakage",
            description: "Without granular tracking, material wastage occur unnoticed until they impact the bottom line (often 2-5%)."
        },
        {
            title: "Black Box Effect",
            description: "Stakeholders cannot effectively audit labor productivity or link capital to verified on-ground progress."
        }
    ];

    return (
        <section id="governance" className="governance-section">
            <div className="governance-container">
                <div className="governance-header reveal">
                    <h2 className="governance-title">The Governance Gap in Execution</h2>
                    <p className="governance-subtitle">Why large-scale portfolios face inevitable variance.</p>
                </div>

                <div className="governance-grid">
                    {issues.map((item, index) => (
                        <div key={index} className="governance-card">
                            <h4 className="governance-card-title">{item.title}</h4>
                            <p className="governance-card-desc">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GovernanceGap;
