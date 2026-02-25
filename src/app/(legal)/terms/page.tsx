import type { Metadata } from 'next';
import styles from '../legal.module.css';

export const metadata: Metadata = {
    title: 'Terms of Service',
    description: 'Terms of service for ivandev.com.',
};

export default function TermsPage() {
    return (
        <section className={styles.legal}>
            <div className="container">
                <h1>Terms of Service</h1>
                <p className={styles.lastUpdated}>Last updated: February 2026</p>

                <div className={styles.legalContent}>
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing and using this website, you accept and agree to be bound by the terms
                        and provisions of this agreement.
                    </p>

                    <h2>2. Intellectual Property</h2>
                    <p>
                        All content on this website — including text, graphics, logos, images, and code — is the
                        property of Ivan and is protected by applicable intellectual property laws. You may not
                        reproduce, distribute, or create derivative works without written permission.
                    </p>

                    <h2>3. Services</h2>
                    <p>
                        The services described on this website are provided as general information. Specific
                        engagement terms, deliverables, and pricing are defined in individual project contracts.
                    </p>

                    <h2>4. Limitation of Liability</h2>
                    <p>
                        This website and its content are provided &quot;as is&quot; without warranties of any kind.
                        We shall not be liable for any damages arising from the use of this website.
                    </p>

                    <h2>5. External Links</h2>
                    <p>
                        This website may contain links to external sites. We are not responsible for the content
                        or privacy practices of those sites.
                    </p>

                    <h2>6. Governing Law</h2>
                    <p>
                        These terms shall be governed by the laws of Spain. Any disputes arising from these terms
                        shall be resolved in the courts of Spain.
                    </p>

                    <h2>7. Changes to Terms</h2>
                    <p>
                        We reserve the right to modify these terms at any time. Changes will be posted on this page
                        with an updated revision date.
                    </p>

                    <h2>8. Contact</h2>
                    <p>
                        For questions about these terms, please contact us via the contact form or email legal@ivandev.com.
                    </p>
                </div>
            </div>
        </section>
    );
}
