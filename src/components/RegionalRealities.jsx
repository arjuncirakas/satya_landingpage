import React from 'react';
import './RegionalRealities.css';

const RegionalRealities = () => {
    const features = [
        {
            title: "Regulatory Alignment",
            description: "Pre-configured to handle Delhi SOR (Schedule of Rates) and AOR (Analysis of Rates).",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
            )
        },
        {
            title: "Intelligent Workflows",
            description: "Default use of SOR templates with triggers for AOR when specific analysis is needed.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
            )
        }
    ];

    const adoptionSteps = [
        { title: "Agile Start", description: "Flexible pricing per site/project. Start with critical modules." },
        { title: "30-Day Pilot", description: "Validate value on 1-2 sites before full rollout." },
        { title: "Rapid Deployment", description: "Bypasses multi-year ERP cycles for immediate value." }
    ];

    return (
        <section className="regional-section">
            <div className="regional-container">
                <div className="regional-content reveal">
                    <h2 className="regional-title">
                        Built for Regional <br /> Execution Realities
                    </h2>

                    <div className="regional-features">
                        {features.map((item, index) => (
                            <div key={index} className="regional-feature">
                                <div className="regional-feature-icon">
                                    {item.icon}
                                </div>
                                <div className="regional-feature-content">
                                    <h4 className="regional-feature-title">{item.title}</h4>
                                    <p className="regional-feature-desc">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="regional-adoption reveal delay-300">
                    <h4 className="adoption-title">Frictionless Adoption</h4>
                    <div className="adoption-steps">
                        {adoptionSteps.map((step, index) => (
                            <div key={index} className="adoption-step">
                                <div className="step-number">0{index + 1}</div>
                                <div className="step-content">
                                    <h5 className="step-title">{step.title}</h5>
                                    <p className="step-desc">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RegionalRealities;
