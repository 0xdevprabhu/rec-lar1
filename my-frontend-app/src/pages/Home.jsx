import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
    return (
        <div className="home-wrapper">
            {/* Hero Section */}
            <section className="hero-section">
                <h1>
                    Build the Future with <br />
                    <span className="gradient-text">VibeStack</span>
                </h1>
                <p>
                    The ultimate full-stack powerhouse combining React, Laravel, and MySQL. 
                    Design beautiful UI, secure your backend, and scale your application effortlessly.
                </p>
                <div className="hero-actions">
                    <Link to="/register" className="btn btn-primary">Start Building Free</Link>
                    <Link to="/login" className="btn btn-outline">Explore Dashboard</Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="features-header">
                    <h2>Why choose VibeStack?</h2>
                    <p>Everything you need to ship your product faster.</p>
                </div>

                <div className="features-grid">
                    {/* Feature 1 */}
                    <div className="feature-card">
                        <div className="icon-wrapper">🚀</div>
                        <h3>Lightning Fast</h3>
                        <p>
                            Powered by Vite and React, experience instant HMR and 
                            blazing fast load times. Your users will love the speed.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="feature-card">
                        <div className="icon-wrapper">🔒</div>
                        <h3>Secure Backend</h3>
                        <p>
                            Robust API protection with Laravel Sanctum. 
                            Your data and user authentication are guarded with top-tier security.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="feature-card">
                        <div className="icon-wrapper">📱</div>
                        <h3>Responsive UI</h3>
                        <p>
                            Flawless design on every device. Our modern CSS architecture 
                            ensures your site looks premium on Desktop, Tablet, and Mobile.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;