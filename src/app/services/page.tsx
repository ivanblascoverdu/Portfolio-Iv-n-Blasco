'use client';

import { useState } from 'react';
import Link from 'next/link';
import CTASection from '@/components/CTASection/CTASection';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './page.module.css';

const phases = [
    {
        number: '01',
        title: 'Discovery',
        objective: 'Understand your business, users, goals, and constraints.',
        deliverables: ['Discovery brief', 'Competitive audit', 'User persona summaries', 'Requirement matrix'],
        timeline: '3–5 business days',
        acceptance: 'Client signs off on the Discovery Brief; all requirements documented and prioritized.',
    },
    {
        number: '02',
        title: 'Strategy',
        objective: 'Define the solution architecture, information architecture, and technical approach.',
        deliverables: ['Technical spec', 'Sitemap / IA diagram', 'Wireframes (low-fi)', 'Project roadmap'],
        timeline: '5–7 business days',
        acceptance: 'Client approves wireframes and technical spec; roadmap agreed upon with scope locked.',
    },
    {
        number: '03',
        title: 'Design',
        objective: 'Create a visual identity and all UI screens at high fidelity.',
        deliverables: ['Design system', 'High-fi mockups (desktop + mobile)', 'Interactive prototype'],
        timeline: '7–10 business days',
        acceptance: 'Client approves final mockups with ≤ 2 revision rounds; design system documented.',
    },
    {
        number: '04',
        title: 'Development',
        objective: 'Build the production application.',
        deliverables: ['Working application (staging)', 'Codebase (GitHub)', 'Test coverage report', 'Accessibility audit'],
        timeline: '15–30 business days',
        acceptance: '≥ 90 Lighthouse score; 0 critical bugs; ≥ 80% test coverage.',
    },
    {
        number: '05',
        title: 'Launch',
        objective: 'Deploy to production and verify everything works.',
        deliverables: ['Production deployment', 'DNS/SSL configuration', 'Analytics setup', 'Go-live checklist'],
        timeline: '2–3 business days',
        acceptance: 'Site live, SSL valid, analytics confirmed, Core Web Vitals green.',
    },
    {
        number: '06',
        title: 'Optimization & Support',
        objective: 'Monitor performance, iterate based on data, and provide ongoing support.',
        deliverables: ['Monthly performance reports', 'A/B test results', 'Bug fixes', 'Feature iterations'],
        timeline: 'Ongoing (retainer)',
        acceptance: 'KPIs trending positively month-over-month; SLA response times met.',
    },
];

const pricingPlans = [
    {
        title: 'Discovery Sprint',
        description: 'For clients unsure about scope who need clarity before committing.',
        price: '€1,500',
        period: 'one-time',
        features: [
            '1-week intensive discovery',
            'Requirements documentation',
            'Technical feasibility assessment',
            'Project estimate & roadmap',
            'No commitment to build',
        ],
    },
    {
        title: 'Fixed-Price Project',
        description: 'For well-defined projects with clear scope and deliverables.',
        price: 'From €5,000',
        period: 'per project',
        features: [
            'Full 6-phase methodology',
            'Strategy through launch',
            'Fixed timeline & budget',
            'Defined deliverables',
            '30-day post-launch support',
        ],
        featured: true,
    },
    {
        title: 'Monthly Retainer',
        description: 'For ongoing development, optimization, and support.',
        price: 'From €2,000',
        period: '/month',
        features: [
            'Dedicated development hours',
            'Priority response (< 24h)',
            'Ongoing feature development',
            'Performance monitoring',
            'Flexible scope',
        ],
    },
];

export default function ServicesPage() {
    useScrollReveal();
    const [openPhase, setOpenPhase] = useState<string | null>(null);

    const togglePhase = (number: string) => {
        setOpenPhase(openPhase === number ? null : number);
    };

    return (
        <>
            {/* Hero */}
            <section className={styles.servicesHero}>
                <div className="container">
                    <p className={`${styles.sectionLabel} reveal`}>Services</p>
                    <h1 className="reveal">A structured process for building web applications that convert</h1>
                    <p className="reveal">
                        Every project follows a clear, phase-based methodology — so you always know what&apos;s happening,
                        what&apos;s next, and exactly what you&apos;ll get.
                    </p>
                </div>
            </section>

            {/* Phases Timeline */}
            <section className={styles.phases}>
                <div className="container">
                    <div className={styles.timeline}>
                        {phases.map((phase) => {
                            const isOpen = openPhase === phase.number;
                            return (
                                <div key={phase.number} className={`${styles.phaseItem} reveal`}>
                                    <div className={styles.phaseNumber}>{phase.number}</div>
                                    <div className={`${styles.phaseContent} ${isOpen ? styles.phaseOpen : ''}`}>
                                        <button
                                            className={styles.phaseHeader}
                                            onClick={() => togglePhase(phase.number)}
                                            aria-expanded={isOpen}
                                        >
                                            <h3>{phase.title}</h3>
                                            <span className={`${styles.phaseChevron} ${isOpen ? styles.chevronOpen : ''}`}>▾</span>
                                        </button>
                                        <div className={`${styles.phaseCollapse} ${isOpen ? styles.phaseCollapseOpen : ''}`}>
                                            <div className={styles.phaseCollapseInner}>
                                                <p className={styles.phaseObjective}>{phase.objective}</p>
                                                <div className={styles.phaseDetails}>
                                                    <div>
                                                        <div className={styles.phaseDetailLabel}>Deliverables</div>
                                                        <ul className={styles.phaseDeliverables}>
                                                            {phase.deliverables.map((d) => (
                                                                <li key={d}>{d}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <div className={styles.phaseDetailLabel}>Timeline</div>
                                                        <div className={styles.phaseDetailValue}>{phase.timeline}</div>
                                                        <div className={styles.phaseDetailLabel} style={{ marginTop: 12 }}>Acceptance Criteria</div>
                                                        <div className={styles.phaseDetailValue}>{phase.acceptance}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className={styles.pricing}>
                <div className="container">
                    <div className={`${styles.sectionHeader} reveal`}>
                        <p className={styles.sectionLabel}>Pricing</p>
                        <h2>Transparent engagement models</h2>
                        <p>Choose the model that fits your needs. Every engagement starts with a conversation.</p>
                    </div>
                    <div className={styles.pricingGrid}>
                        {pricingPlans.map((plan) => (
                            <div key={plan.title} className={`${styles.pricingCard} ${plan.featured ? styles.featured : ''} reveal`}>
                                <h3>{plan.title}</h3>
                                <p>{plan.description}</p>
                                <div className={styles.pricingPrice}>
                                    {plan.price} <span>{plan.period}</span>
                                </div>
                                <ul className={styles.pricingFeatures}>
                                    {plan.features.map((f) => (
                                        <li key={f}>{f}</li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                                    Get Started
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title="Let's discuss your project"
                description="Book a free call and I'll help you figure out the best approach for your goals."
                secondaryLabel=""
            />
        </>
    );
}
