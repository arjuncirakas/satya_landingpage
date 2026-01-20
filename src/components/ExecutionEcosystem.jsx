import React from 'react';
import './ExecutionEcosystem.css';

const ExecutionEcosystem = () => {
    const stages = [
        {
            title: "Project & Site Progress",
            description: "Real-time tracking of physical completion against targets."
        },
        {
            title: "Material & Inventory",
            description: "End-to-end consumption monitoring to prevent stock-outs."
        },
        {
            title: "Workforce Management",
            description: "Gang-level tracking and subcontractor accountability."
        },
        {
            title: "Yield Assessment",
            description: "Comparing theoretical norms against actual consumption."
        },
        {
            title: "Management Dashboards",
            description: "Centralized intelligence for portfolio-wide decisions."
        }
    ];

    return (
        <section id="ecosystem" className="ecosystem-section">
            <div className="ecosystem-container">
                <div className="ecosystem-header reveal">
                    <h2 className="ecosystem-title">End-to-End Execution Ecosystem</h2>
                    <div className="ecosystem-accent"></div>
                </div>

                <div className="ecosystem-stages">
                    {stages.map((stage, index) => (
                        <div key={index} className="ecosystem-stage">
                            <span className="stage-number">Stage 0{index + 1}</span>
                            <h4 className="stage-title">{stage.title}</h4>
                            <p className="stage-desc">{stage.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExecutionEcosystem;
