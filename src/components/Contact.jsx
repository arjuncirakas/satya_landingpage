import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Using Formspree - replace 'YOUR_FORM_ID' with actual Formspree form ID
            // Or use your own backend endpoint
            const response = await fetch('https://formspree.io/f/techsupport@ahimsa.global', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    company: formData.company,
                    message: formData.message,
                    _replyto: formData.email,
                    _subject: `SATYA Contact: New inquiry from ${formData.name}`
                })
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData({ name: '', email: '', company: '', message: '' });
            }
        } catch (error) {
            // Fallback to mailto if fetch fails
            const mailtoLink = `mailto:techsupport@ahimsa.global?subject=${encodeURIComponent(`SATYA Contact: Inquiry from ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nMessage:\n${formData.message}`)}`;
            window.location.href = mailtoLink;
        }

        setIsSubmitting(false);
    };

    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                <div className="contact-content reveal">
                    <span className="contact-label">Get in Touch</span>
                    <h2 className="contact-title">
                        Ready to Transform <br />Your Project Governance?
                    </h2>
                    <p className="contact-description">
                        Schedule a demo or start your 30-day pilot. Our team of construction technology
                        experts will guide you through the implementation process.
                    </p>
                    <p className="contact-email-note">
                        Or email us directly at: <a href="mailto:techsupport@ahimsa.global">techsupport@ahimsa.global</a>
                    </p>
                </div>

                <div className="contact-form-wrapper reveal delay-300">
                    {submitted ? (
                        <div className="contact-success">
                            <div className="success-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            </div>
                            <h3>Message Sent!</h3>
                            <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                            <button
                                className="btn-satya"
                                onClick={() => setSubmitted(false)}
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@company.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="company">Company / Organization</label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Your Company Name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your project requirements..."
                                    rows="5"
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn-satya contact-submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
