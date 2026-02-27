// src/components/GuestRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const GuestRoute = ({ children }) => {
    // LocalStorage-ல டோக்கன் இருக்கான்னு பாக்குறோம்
    const token = localStorage.getItem('auth_token');

    // டோக்கன் இருந்தா (ஏற்கனவே லாகின் பண்ணிருந்தா), நேரா Dashboard-க்கு விரட்டிடுவோம்!
    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    // டோக்கன் இல்லன்னா மட்டும் அவங்க கேட்ட பேஜை (Login/Register) காட்டும்
    return children;
};

export default GuestRoute;