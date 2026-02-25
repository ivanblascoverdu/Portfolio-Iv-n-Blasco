import type { Metadata } from 'next';
import styles from '../legal.module.css';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy policy for ivandev.com — how we handle your data.',
};

export default function PrivacyPage() {
    return (
        <section className={styles.legal}>
            <div className="container">
                <h1>Privacy Policy</h1>
                <p className={styles.lastUpdated}>Last updated: February 2026</p>

                <div className={styles.legalContent}>
                    <h2>1. Information We Collect</h2>
                    <p>
                        When you use our contact form, we collect the information you provide: name, email address,
                        company name, budget range, and project description. We do not collect any information
                        automatically beyond basic, anonymized analytics.
                    </p>

                    <h2>2. How We Use Your Information</h2>
                    <p>We use the information you provide to:</p>
                    <ul>
                        <li>Respond to your inquiry</li>
                        <li>Discuss potential project collaboration</li>
                        <li>Send you a proposal if requested</li>
                    </ul>
                    <p>We will never sell, rent, or share your personal information with third parties for marketing purposes.</p>

                    <h2>3. Analytics</h2>
                    <p>
                        We use privacy-friendly analytics (Plausible Analytics) that does not use cookies and does not
                        track personal data. No consent banner is needed as no personally identifiable information is collected.
                    </p>

                    <h2>4. Third-Party Services</h2>
                    <p>We may use the following third-party services:</p>
                    <ul>
                        <li><strong>Plausible Analytics</strong> — privacy-friendly website analytics</li>
                        <li><strong>Cal.com / Calendly</strong> — booking widget for scheduling calls</li>
                        <li><strong>Resend</strong> — transactional email service for form notifications</li>
                    </ul>

                    <h2>5. Data Retention</h2>
                    <p>
                        Contact form submissions are retained for the duration of any active business discussion.
                        If no engagement results, submissions are deleted within 12 months.
                    </p>

                    <h2>6. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Request access to personal data we hold about you</li>
                        <li>Request correction or deletion of your data</li>
                        <li>Withdraw consent at any time</li>
                    </ul>

                    <h2>7. Contact</h2>
                    <p>
                        For any privacy-related inquiries, please email privacy@ivandev.com or use the contact form.
                    </p>
                </div>
            </div>
        </section>
    );
}
