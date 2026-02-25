'use client';

import CTASection from '@/components/CTASection/CTASection';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './page.module.css';

const values = [
    { icon: '🎯', title: 'Results-Driven', description: 'Every decision ties back to a business outcome. I build with purpose, not just for the sake of building.' },
    { icon: '🤝', title: 'Transparent Process', description: 'You always know what\'s happening. Weekly updates, shared boards, and clear communication at every step.' },
    { icon: '⚡', title: 'Quality First', description: 'Clean code, accessible design, and robust testing. I build things that last and perform.' },
];

const stack = [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'HTML/CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB'] },
    { category: 'Design', items: ['Figma', 'Design Systems', 'Prototyping', 'UX Research'] },
    { category: 'DevOps', items: ['Vercel', 'AWS', 'Docker', 'CI/CD', 'GitHub Actions'] },
];

export default function AboutPage() {
    useScrollReveal();

    return (
        <>
            {/* Hero */}
            <section className={styles.aboutHero}>
                <div className="container">
                    <div className={styles.aboutGrid}>
                        <div className={styles.aboutContent}>
                            <p className={`${styles.sectionLabel} reveal`}>About Me</p>
                            <h1 className="reveal">Building software that makes businesses grow</h1>
                            <p className="reveal">
                                I&apos;m a full-stack developer and designer who specializes in building
                                high-performance web applications for businesses. With over 3 years of experience,
                                I&apos;ve helped companies across fintech, healthcare, and e-commerce turn ideas
                                into products that drive real results.
                            </p>
                            <p className="reveal">
                                I believe in a structured, transparent approach to development. Every project
                                I take on follows a clear methodology — from discovery through launch and beyond —
                                so there are never surprises about scope, timeline, or deliverables.
                            </p>
                            <p className="reveal">
                                When I&apos;m not coding, I&apos;m learning about design systems, contributing
                                to open source, and writing about web development best practices.
                            </p>
                        </div>
                        <div className={`${styles.aboutPhoto} reveal`}>
                            👨‍💻
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className={styles.values}>
                <div className="container">
                    <div className={`${styles.sectionHeader} reveal`}>
                        <p className={styles.sectionLabel}>How I Work</p>
                        <h2>Values that guide every project</h2>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map((v) => (
                            <div key={v.title} className={`${styles.valueCard} reveal`}>
                                <div className={styles.valueIcon}>{v.icon}</div>
                                <h3>{v.title}</h3>
                                <p>{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className={styles.stack}>
                <div className="container">
                    <div className={`${styles.sectionHeader} reveal`}>
                        <p className={styles.sectionLabel}>Tech Stack</p>
                        <h2>Tools I use daily</h2>
                    </div>
                    <div className={`${styles.stackGrid} stagger`}>
                        {stack.map((cat) => (
                            <div key={cat.category} className={`${styles.stackCategory} reveal`}>
                                <h3>{cat.category}</h3>
                                <div className={styles.stackList}>
                                    {cat.items.map((item) => (
                                        <div key={item} className={styles.stackItem}>{item}</div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title="Let's work together"
                description="I'm always open to discussing new projects and opportunities."
            />
        </>
    );
}
