import React from 'react';
import './EngineeringBOQ.css';

const EngineeringBOQ = () => {
    const features = [
        {
            title: "Automated Rate Analysis",
            description: "Integrates standard rate libraries (DSR/PAR) instantly."
        },
        {
            title: "Structure & Logic",
            description: "Maintains a transparent rate build-up and clear audit trail."
        },
        {
            title: "Version Control",
            description: "Eliminates conflicts between Estimation, Execution and Billing."
        }
    ];

    return (
        <section id="engineering-boq" className="boq-section">
            <div className="boq-container">
                <div className="boq-content reveal">
                    <span className="boq-label">The Engine of Control</span>
                    <h2 className="boq-title">
                        The Engineering <br /> <span className="text-orange">BOQ Standard</span>
                    </h2>
                    <p className="boq-description">
                        SATYA converts standard Excel or PDF BOQs into intelligent, structured Engineering BOQs.
                        One source of truth drives planning, procurement, site progress, and billing.
                    </p>

                    <div className="boq-features">
                        {features.map((item, index) => (
                            <div key={index} className="boq-feature">
                                <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                    <polyline points="10 9 9 9 8 9"></polyline>
                                </svg>
                                <div className="feature-content">
                                    <h5 className="feature-title">{item.title}</h5>
                                    <p className="feature-desc">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="boq-visual reveal delay-300">
                    <div className="boq-card">
                        <div className="boq-card-header">
                            <div className="boq-card-header-left">
                                <svg className="spreadsheet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="3" y1="9" x2="21" y2="9"></line>
                                    <line x1="3" y1="15" x2="21" y2="15"></line>
                                    <line x1="9" y1="9" x2="9" y2="21"></line>
                                    <line x1="15" y1="9" x2="15" y2="21"></line>
                                </svg>
                                <span>Rate Analysis Logic</span>
                            </div>
                            <div className="audit-badge">Audit Ready</div>
                        </div>

                        <div className="boq-card-body">
                            <div className="boq-table-header">
                                <span>Component</span>
                                <span>Cost Impact</span>
                            </div>
                            <div className="boq-table-row">
                                <span>Cement (PPC)</span>
                                <span className="variance-negative">+4.2% Variance</span>
                            </div>
                            <div className="boq-table-row">
                                <span>Steel (TMT)</span>
                                <span className="variance-positive">In Norms</span>
                            </div>

                            <div className="boq-chart-placeholder">
                                <svg className="chart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline>
                                    <polyline points="16,7 22,7 22,13"></polyline>
                                </svg>
                            </div>

                            <p className="boq-note">
                                Moving from post-mortem analysis to active intervention. Discrepancies flagged instantly.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EngineeringBOQ;
