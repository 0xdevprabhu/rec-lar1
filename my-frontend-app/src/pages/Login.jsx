import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Login.css';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            // Laravel API Login Endpoint
            const res = await axios.post('http://127.0.0.1:8000/api/login', { email, password });
            
            // Token-ஐ சேமிக்கிறோம்
            localStorage.setItem('auth_token', res.data.access_token); 
            
            alert("Welcome Back! Vibe Starts Now 🎸");
            
            // Navigate பண்றதுக்கு பதிலா window.location யூஸ் பண்றோம் (அப்பதான் Navbar அப்டேட் ஆகும்)
            window.location.href = "/dashboard"; 
        } catch (err) {
            alert("Invalid Email or Password! Try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            {/* Left Side: Visuals */}
            <div className="login-visual">
                <div className="brand-content">
                    <h1>Welcome Back.</h1>
                    <p>
                        Pick up right where you left off. Access your dashboard, 
                        manage your projects, and keep the vibe going.
                    </p>
                </div>
                <div className="visual-footer">
                    <p>© 2024 VibeStack Inc.</p>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="login-form-section">
                <div className="form-wrapper">
                    <h2>Log In 🔑</h2>
                    <p className="subtitle">Enter your credentials to access your account.</p>
                    
                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <label>Email Address</label>
                            <input 
                                type="email" 
                                placeholder="name@company.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                        </div>

                        {/* Dummy Forgot Password Link */}
                        <div className="forgot-password">
                            <a href="#forgot">Forgot Password?</a>
                        </div>

                        <button type="submit" className="submit-btn" disabled={isLoading}>
                            {isLoading ? "Authenticating..." : "Log In"}
                        </button>
                    </form>

                    <div className="register-redirect">
                        Don't have an account? 
                        <Link to="/register">Sign up for free</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;