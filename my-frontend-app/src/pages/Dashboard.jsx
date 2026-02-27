import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // எதிர்காலத்தில் API call பண்ண
import '../styles/Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState({ name: "Vibe Coder" });

    // API-ல் இருந்து யூசர் டேட்டாவை எடுப்பதற்கான சிறிய முன் தயாரிப்பு
    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('auth_token');
            if (token) {
                // Future: await axios.get('http://127.0.0.1:8000/api/user', ...)
                // இப்போதைக்கு டம்மி டேட்டா இருக்கட்டும்
                setUser({ name: "Vibe Coder" }); 
            }
        };
        fetchUser();
    }, []);

    const handleLogout = () => {
        // டோக்கனை அழித்து வெளியே அனுப்புதல்
        localStorage.removeItem('auth_token');
        alert("Logged out successfully! See ya 👋");
        // Navbar-ஐ அப்டேட் செய்ய window.location சிறந்தது
        window.location.href = "/login";
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <h3>Vibe<span>Panel</span></h3>
                
                <ul className="sidebar-menu">
                    <li className="active">
                        <span>📊</span> Overview
                    </li>
                    <li>
                        <span>🚀</span> Projects
                    </li>
                    <li>
                        <span>👥</span> Team
                    </li>
                    <li>
                        <span>⚙️</span> Settings
                    </li>
                </ul>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="main-content">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="welcome-text">
                        <h1>Hello, {user.name}! 👋</h1>
                        <p>Here's what's happening with your projects today.</p>
                    </div>
                    <div className="date-badge">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </header>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon">🔥</div>
                            <span className="stat-label">+12% this week</span>
                        </div>
                        <div className="stat-value">24</div>
                        <span className="stat-label">Active Projects</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon">💰</div>
                            <span className="stat-label">Pending</span>
                        </div>
                        <div className="stat-value">$12.4k</div>
                        <span className="stat-label">Total Revenue</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon">⭐</div>
                            <span className="stat-label">High Priority</span>
                        </div>
                        <div className="stat-value">98%</div>
                        <span className="stat-label">Client Satisfaction</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-header">
                            <div className="stat-icon">⚡</div>
                            <span className="stat-label">Speed</span>
                        </div>
                        <div className="stat-value">12ms</div>
                        <span className="stat-label">Avg. Response Time</span>
                    </div>
                </div>

                {/* Recent Activity Section */}
                <section className="activity-section">
                    <h3>Recent Activity</h3>
                    <ul className="activity-list">
                        <li className="activity-item">
                            <div className="activity-icon">💻</div>
                            <div className="activity-info">
                                <h4>New Project Created</h4>
                                <p>You started "E-commerce Vibe" project.</p>
                            </div>
                            <span className="activity-time">2 mins ago</span>
                        </li>
                        <li className="activity-item">
                            <div className="activity-icon">🎨</div>
                            <div className="activity-info">
                                <h4>Design Update</h4>
                                <p>Homepage UI refreshed successfully.</p>
                            </div>
                            <span className="activity-time">1 hour ago</span>
                        </li>
                        <li className="activity-item">
                            <div className="activity-icon">🔐</div>
                            <div className="activity-info">
                                <h4>Security Check</h4>
                                <p>System scan completed. No threats found.</p>
                            </div>
                            <span className="activity-time">3 hours ago</span>
                        </li>
                    </ul>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;