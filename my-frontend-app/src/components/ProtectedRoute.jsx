import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import '../styles/ProtectedRoute.css';

const ProtectedRoute = ({ children }) => {
    const [isVerifying, setIsVerifying] = useState(true);
    const token = localStorage.getItem('auth_token');

    // Premium Vibe-க்காக ஒரு 0.5 செகண்ட் லோடிங் அனிமேஷன் காட்டுறோம்
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVerifying(false);
        }, 500); // 500 மில்லிசெகண்ட்கள்

        return () => clearTimeout(timer);
    }, []);

    // 1. முதல்ல செக் பண்ற வரைக்கும் Loading Screen காட்டும்
    if (isVerifying) {
        return (
            <div className="protected-loader-container">
                <div className="vibe-spinner"></div>
                <div className="protected-text">Verifying Access... 🛡️</div>
            </div>
        );
    }

    // 2. டோக்கன் இல்லன்னா (லாகின் பண்ணலனா), Login பேஜுக்கு துரத்திடும்
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // 3. டோக்கன் இருந்தா, அவங்க கேட்ட பேஜை (Dashboard) காட்டும்
    return children;
};

export default ProtectedRoute;