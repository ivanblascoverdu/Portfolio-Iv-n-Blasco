'use client';

import { useState, FormEvent } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './page.module.css';

export default function ContactPage() {
    useScrollReveal();

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        // Honeypot check
        if (formData.get('website')) return;

        setLoading(true);

        // Simulate form submission (replace with actual API route)
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setSubmitted(true);
        setLoading(false);
    }

    return (
        <>
            <section className={styles.contactHero}>
                <div className="container">
                    <p className={`${styles.sectionLabel} reveal`}>Contact</p>
                    <h1 className="reveal">Let&apos;s build something great together</h1>
                    <p className="reveal">
                        Fill out the form below or book a call directly.
                        I&apos;ll get back to you within 24 hours.
                    </p>
                </div>
            </section>

            <section className={styles.contactSection}>
                <div className="container">
                    <div className={styles.contactGrid}>
                        {/* Form */}
                        <div className="reveal">
                            {submitted ? (
                                <div className={styles.successMessage}>
                                    <h3>✓ Message Sent!</h3>
                                    <p>Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className={styles.form}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="name">Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            placeholder="Your name"
                                            autoComplete="name"
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="email">Email *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            placeholder="you@company.com"
                                            autoComplete="email"
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="company">Company</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            placeholder="Your company name"
                                            autoComplete="organization"
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="budget">Budget Range</label>
                                        <select id="budget" name="budget">
                                            <option value="">Select a range</option>
                                            <option value="<5k">&lt; €5,000</option>
                                            <option value="5k-10k">€5,000 – €10,000</option>
                                            <option value="10k-25k">€10,000 – €25,000</option>
                                            <option value=">25k">&gt; €25,000</option>
                                            <option value="retainer">Monthly Retainer</option>
                                        </select>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="message">Project Description *</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            placeholder="Tell me about your project, goals, and timeline..."
                                        />
                                    </div>

                                    {/* Honeypot */}
                                    <div className={styles.honeypot} aria-hidden="true">
                                        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                                        {loading ? 'Sending...' : 'Send Message'}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className={`${styles.sidebar} reveal`}>
                            <div className={styles.infoCard}>
                                <h3>Book a Call</h3>
                                <p>Prefer to talk? Book a free 30-minute strategy call to discuss your project.</p>
                                <a
                                    href="https://calendly.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                >
                                    Schedule a Call
                                </a>
                            </div>

                            <div className={styles.infoCard}>
                                <h3>What happens next?</h3>
                                <div className={styles.infoList}>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}>1️⃣</span>
                                        I&apos;ll review your message within 24 hours
                                    </div>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}>2️⃣</span>
                                        We&apos;ll schedule a call to discuss details
                                    </div>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}>3️⃣</span>
                                        I&apos;ll send a proposal with scope & timeline
                                    </div>
                                </div>
                            </div>

                            <div className={styles.infoCard}>
                                <h3>Quick Info</h3>
                                <div className={styles.infoList}>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}>📍</span>
                                        Based in Spain (CET/CEST)
                                    </div>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}>⏰</span>
                                        Response within 24 hours
                                    </div>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}>🌍</span>
                                        Working with clients worldwide
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
