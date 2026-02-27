import React from 'react';
import '../styles/About.css';

function About() {
    return (
        <div className="about-wrapper">
            {/* Hero Section */}
            <section className="about-hero">
                <h1>About <span>VibeStack</span></h1>
                <p>
                    We are a team of passionate developers building the ultimate tools 
                    for the modern web. Our goal is to make full-stack development 
                    fast, secure, and incredibly fun.
                </p>
            </section>

            {/* Stats Section */}
            <section className="stats-container">
                <div className="stat-item">
                    <div className="stat-number">10k+</div>
                    <div className="stat-label">Developers</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">99.9%</div>
                    <div className="stat-label">Uptime</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">24/7</div>
                    <div className="stat-label">Support</div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <h2>Our Mission 🚀</h2>
                <p>
                    Traditional web development can be slow and painful. We created VibeStack 
                    to bridge the gap between frontend beauty (React) and backend power (Laravel). 
                    We believe that when developers have the right tools, they don't just write code—they create art.
                </p>
                <p>
                    Whether you are building a SaaS product, an e-commerce platform, or your 
                    personal portfolio, VibeStack provides the perfect foundation to scale your ideas into reality.
                </p>
            </section>
        </div>
    );
}

export default About;