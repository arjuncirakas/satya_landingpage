import React from 'react';
import './Footer.css';

const Footer = () => {
    const platformLinks = [
        { label: "Governance", href: "#governance" },
        { label: "Ecosystem", href: "#ecosystem" },
        { label: "Engineering BOQ", href: "#engineering-boq" },
        { label: "Contact", href: "#contact" }
    ];

    const governanceLinks = [
        { label: "Strategic Planning", href: "#" },
        { label: "C-Suite Analytics", href: "#" },
        { label: "Compliance", href: "#" }
    ];

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <img src="/logo_full.png" alt="SATYA" className="footer-logo" />
                        <p className="footer-description">
                            SATYA is built by construction professionals who understand that margins are tight and labor costs are rising.
                            Shaped by real project inputs and on-the-ground challenges.
                        </p>
                    </div>

                    {/* Platform Links */}
                    <div className="footer-column">
                        <h6 className="footer-column-title">Platform</h6>
                        <ul className="footer-links">
                            {platformLinks.map((link, i) => (
                                <li key={i}><a href={link.href}>{link.label}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Governance Links */}
                    <div className="footer-column">
                        <h6 className="footer-column-title">Governance</h6>
                        <ul className="footer-links">
                            {governanceLinks.map((link, i) => (
                                <li key={i}><a href={link.href}>{link.label}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <div className="footer-status">
                        <span className="status-dot"></span>
                        <span>Platform Status: Audit-Ready</span>
                    </div>
                    <span className="footer-copyright">© 2026 CIRAKAS CONSULTING | SATYA SYSTEMS</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
