import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = ['Governance', 'Ecosystem', 'Engineering BOQ', 'Contact'];

    return (
        <header className="navbar">
            <div className="navbar-container">
                <a href="/" className="navbar-logo">
                    <img src="/logo_full.png" alt="SATYA - Site Analysis Tracking and Yield Assessment" />
                </a>

                <nav className={`navbar-nav ${mobileMenuOpen ? 'active' : ''}`}>
                    {navItems.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="navbar-link"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                    <button className="btn-satya navbar-cta">Access Platform</button>
                </nav>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}></span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
