'use client';

import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import CTASection from '@/components/CTASection/CTASection';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './page.module.css';

export default function WorkPage() {
    useScrollReveal();

    return (
        <>
            <section className={styles.workHero}>
                <div className="container">
                    <p className={`${styles.sectionLabel} reveal`}>Selected Work</p>
                    <h1 className="reveal">Projects built with real technologies</h1>
                    <p className="reveal">
                        Full-stack applications deployed to production. Each project walks you through the
                        problem, approach, tech stack, and source code.
                    </p>
                </div>
            </section>

            <section className={styles.projectsSection}>
                <div className="container">
                    <div className={styles.projectsList}>
                        {projects.map((project) => (
                            <Link
                                key={project.slug}
                                href={`/work/${project.slug}`}
                                className={`${styles.projectRow} reveal`}
                            >
                                <div className={styles.projectImage}>
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        width={300}
                                        height={200}
                                        className={styles.projectImg}
                                    />
                                </div>
                                <div className={styles.projectInfo}>
                                    <div className={styles.projectTags}>
                                        <span className="badge">{project.industry}</span>
                                        {project.tags.slice(0, 3).map((tag) => (
                                            <span key={tag} className="badge" style={{ background: 'var(--bg-surface-hover)', color: 'var(--text-secondary)' }}>{tag}</span>
                                        ))}
                                    </div>
                                    <h2>{project.title}</h2>
                                    <p>{project.summary}</p>
                                    <div className={styles.resultsRow}>
                                        {project.results.slice(0, 3).map((r) => (
                                            <div key={r.label} className={styles.resultItem}>
                                                <div className={styles.resultValue}>{r.value}</div>
                                                <div className={styles.resultLabel}>{r.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className={styles.projectActions}>
                                        <span className={styles.projectLink}>Read Case Study →</span>
                                        <div className={styles.externalLinks}>
                                            {project.github && (
                                                <span className={styles.extLink}>GitHub ↗</span>
                                            )}
                                            {project.liveUrl && (
                                                <span className={styles.extLink}>Live Demo ↗</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title="Have a project in mind?"
                description="Let's talk about how I can help you build something great."
            />
        </>
    );
}
