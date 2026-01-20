import React from 'react';
import './MeasurableImpact.css';

const MeasurableImpact = () => {
    const stats = [
        {
            value: "800-2000%",
            text: "ROI per project/year through leakage prevention and efficiency gains."
        },
        {
            value: "2-5%",
            text: "Reduction in material leakage and unauthorized cost overruns."
        },
        {
            value: "Audit Ready",
            text: "A clear, immutable digital trail for all billing and variations, reducing disputes."
        }
    ];

    return (
        <section className="impact-section">
            <div className="impact-container">
                <div className="impact-grid">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="impact-card tech-border reveal"
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className="impact-value">{stat.value}</div>
                            <p className="impact-text">{stat.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MeasurableImpact;
