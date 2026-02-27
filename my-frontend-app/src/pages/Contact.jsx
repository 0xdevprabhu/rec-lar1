import React, { useState } from 'react';
import '../styles/Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSending, setIsSending] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSending(true);

        // Dummy API Call (Fake delay for UI feel)
        setTimeout(() => {
            alert("Thanks for reaching out! We'll vibe with you soon. 🎸");
            setFormData({ name: '', email: '', subject: '', message: '' }); // Form-ஐ க்ளியர் பண்ண
            setIsSending(false);
        }, 1500);
    };

    return (
        <div className="contact-wrapper">
            {/* Header */}
            <div className="contact-header">
                <h1>Get in <span>Touch</span></h1>
                <p>Have a question, feedback, or just want to say hi? Drop us a message and our team will get back to you shortly.</p>
            </div>

            <div className="contact-content">
                {/* Left Side: Contact Information */}
                <div className="contact-info-card">
                    <div className="info-item">
                        <div className="info-icon">📍</div>
                        <div className="info-text">
                            <h4>Our Headquarters</h4>
                            <p>123 Vibe Street, Tech Park<br />Silicon Valley, CA 94025</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-icon">📧</div>
                        <div className="info-text">
                            <h4>Email Us</h4>
                            <p>hello@vibestack.com<br />support@vibestack.com</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-icon">📞</div>
                        <div className="info-text">
                            <h4>Call Us</h4>
                            <p>+1 (555) 123-4567<br />Mon-Fri, 9am - 6pm</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Contact Form */}
                <div className="contact-form-card">
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="input-group">
                                <label>Your Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    placeholder="John Doe" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>
                            <div className="input-group">
                                <label>Email Address</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    placeholder="john@example.com" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    required 
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Subject</label>
                            <input 
                                type="text" 
                                name="subject" 
                                placeholder="How can we help you?" 
                                value={formData.subject}
                                onChange={handleChange}
                                required 
                            />
                        </div>

                        <div className="input-group">
                            <label>Message</label>
                            <textarea 
                                name="message" 
                                placeholder="Write your message here..." 
                                value={formData.message}
                                onChange={handleChange}
                                required 
                            ></textarea>
                        </div>

                        <button type="submit" className="submit-btn" disabled={isSending}>
                            {isSending ? "Sending Message..." : "Send Message 🚀"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;