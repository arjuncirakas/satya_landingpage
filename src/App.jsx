import React, { useEffect } from 'react';

// Import all components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GovernanceGap from './components/GovernanceGap';
import ExecutionEcosystem from './components/ExecutionEcosystem';
import EngineeringBOQ from './components/EngineeringBOQ';
import StrategicEnablers from './components/StrategicEnablers';
import MeasurableImpact from './components/MeasurableImpact';
import RegionalRealities from './components/RegionalRealities';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Import App styles
import './App.css';

const App = () => {
    useEffect(() => {
        // Intersection Observer for reveal animations
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1 }
        );

        // Observe all elements with 'reveal' class
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

        // Cleanup
        return () => observer.disconnect();
    }, []);

    return (
        <div className="app-wrapper">
            <Navbar />
            <main className="main-content">
                <Hero />
                <GovernanceGap />
                <ExecutionEcosystem />
                <EngineeringBOQ />
                <StrategicEnablers />
                <MeasurableImpact />
                <RegionalRealities />
                <Contact />
                <FinalCTA />
            </main>
            <Footer />
        </div>
    );
};

export default App;
