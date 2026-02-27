import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Register.css';

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false); // லோடிங் காட்ட
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsLoading(true); // பட்டன் லோடிங் ஆரம்பம்
        try {
            await axios.post('http://127.0.0.1:8000/api/register', { name, email, password });
            alert("Account Created Successfully! 🔥");
            navigate('/login');
        } catch (err) {
            alert("Registration failed. Email might be taken!");
        } finally {
            setIsLoading(false); // லோடிங் முடிவு
        }
    };

    return (
        <div className="register-container">
            {/* Left Side: Visuals (Desktop Only) */}
            <div className="register-visual">
                <div className="brand-content">
                    <h1>VibeStack.</h1>
                    <p>
                        Join the community of modern developers. 
                        Build faster, scale better, and vibe harder with our 
                        ultimate full-stack solution.
                    </p>
                </div>
                <div className="visual-footer">
                    <p>© 2024 VibeStack Inc.</p>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="register-form-section">
                <div className="form-wrapper">
                    <h2>Create Account 🚀</h2>
                    <p className="subtitle">Enter your details to get started.</p>
                    
                    <form onSubmit={handleRegister}>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input 
                                type="text" 
                                placeholder="eg. John Wick" 
                                value={name}
                                onChange={(e) => setName(e.target.value)} 
                                required 
                            />
                        </div>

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
                                placeholder="Min 8 characters" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                        </div>

                        <button type="submit" className="submit-btn" disabled={isLoading}>
                            {isLoading ? "Creating..." : "Sign Up"}
                        </button>
                    </form>

                    <div className="login-redirect">
                        Already have an account? 
                        <Link to="/login">Log in</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;