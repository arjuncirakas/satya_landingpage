import React from 'react';
import './StrategicEnablers.css';

const StrategicEnablers = () => {
    const roles = [
        {
            role: "CXOs & Owners",
            description: "Gain total capital visibility and governance over the entire portfolio.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        },
        {
            role: "PMOs",
            description: "Standardize execution processes and automate routine reporting.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
            )
        },
        {
            role: "Project Managers",
            description: "Reduce administrative burden (too many Excel sheets) and focus on blockers.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4L2 18Z"></path>
                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                </svg>
            )
        },
        {
            role: "Quantity Surveyors",
            description: "Automate complex calculations like Rate Analysis and eliminate errors.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                    <path d="M16 11l-4 4-4-4"></path>
                    <line x1="5" y1="21" x2="19" y2="21"></line>
                    <line x1="3" y1="7" x2="7" y2="3"></line>
                    <line x1="7" y1="7" x2="3" y2="3"></line>
                    <line x1="17" y1="7" x2="21" y2="3"></line>
                    <line x1="21" y1="7" x2="17" y2="3"></line>
                </svg>
            )
        }
    ];

    return (
        <section className="enablers-section">
            <div className="enablers-container">
                <div className="enablers-header reveal">
                    <h2 className="enablers-title">Strategic Enablers by Role</h2>
                    <p className="enablers-subtitle">Empowering the entire project ecosystem.</p>
                </div>

                <div className="enablers-grid">
                    {roles.map((item, index) => (
                        <div key={index} className="enabler-card reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                            <div className="enabler-icon">
                                {item.icon}
                            </div>
                            <h4 className="enabler-role">{item.role}</h4>
                            <p className="enabler-desc">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StrategicEnablers;
