import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects, getProjectBySlug } from '@/data/projects';
import CTASection from '@/components/CTASection/CTASection';
import CaseStudyClient from './CaseStudyClient';
import styles from './page.module.css';
import type { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return { title: 'Project Not Found' };

    return {
        title: `${project.title} — Case Study`,
        description: project.summary,
        openGraph: {
            title: project.title,
            description: project.summary,
            type: 'article',
        },
    };
}

export default async function CaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();

    const currentIndex = projects.findIndex((p) => p.slug === slug);
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

    return (
        <>
            <CaseStudyClient />

            {/* Hero */}
            <section className={styles.caseHero}>
                <div className="container">
                    <Link href="/work" className={styles.backLink}>← Back to Work</Link>
                    <div className={styles.caseTags}>
                        <span className="badge">{project.industry}</span>
                        {project.tags.map((tag) => (
                            <span key={tag} className="badge" style={{ background: 'var(--bg-surface-hover)', color: 'var(--text-secondary)' }}>{tag}</span>
                        ))}
                    </div>
                    <h1>{project.title}</h1>
                    <p className={styles.caseSummary}>{project.description}</p>

                    {/* External Links */}
                    <div className={styles.caseLinks}>
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                            >
                                ⭐ View on GitHub
                            </a>
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                🚀 Live Demo
                            </a>
                        )}
                    </div>
                </div>
            </section>

            {/* Project Image */}
            <section className={styles.caseImage}>
                <div className="container">
                    <div className={styles.imageWrapper}>
                        <Image
                            src={project.image}
                            alt={project.title}
                            width={1200}
                            height={800}
                            className={styles.projectScreenshot}
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* Results Bar */}
            <section className={styles.resultsBar}>
                <div className="container" style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
                    {project.results.map((r) => (
                        <div key={r.label} className={styles.resultItem}>
                            <div className={styles.resultValue}>{r.value}</div>
                            <div className={styles.resultLabel}>{r.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Problem */}
            <section className={styles.caseSection}>
                <div className="container">
                    <p className={styles.caseSectionLabel}>The Problem</p>
                    <h2>Challenge & Context</h2>
                    <p>{project.problem}</p>
                </div>
            </section>

            {/* Approach */}
            <section className={styles.caseSection}>
                <div className="container">
                    <p className={styles.caseSectionLabel}>The Approach</p>
                    <h2>Strategy & Rationale</h2>
                    <p>{project.approach}</p>
                </div>
            </section>

            {/* Phases */}
            <section className={styles.caseSection}>
                <div className="container">
                    <p className={styles.caseSectionLabel}>Phases Executed</p>
                    <h2>How It Was Built</h2>
                    <div className={styles.casePhases}>
                        {project.phases.map((phase) => (
                            <div key={phase.name} className={styles.casePhase}>
                                <div className={styles.casePhaseName}>{phase.name}</div>
                                <div className={styles.casePhaseDesc}>{phase.description}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Deliverables */}
            <section className={styles.caseSection}>
                <div className="container">
                    <p className={styles.caseSectionLabel}>Deliverables</p>
                    <h2>What Was Delivered</h2>
                    <div className={styles.deliverablesList}>
                        {project.deliverables.map((d) => (
                            <div key={d} className={styles.deliverableItem}>{d}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Navigation */}
            <div className={styles.caseNav}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    {prevProject ? (
                        <Link href={`/work/${prevProject.slug}`} className={styles.caseNavLink}>
                            ← {prevProject.title}
                        </Link>
                    ) : <span />}
                    {nextProject ? (
                        <Link href={`/work/${nextProject.slug}`} className={styles.caseNavLink}>
                            {nextProject.title} →
                        </Link>
                    ) : <span />}
                </div>
            </div>

            <CTASection
                title="Want to build something similar?"
                description="Let's talk about your project and how I can help."
            />
        </>
    );
}
