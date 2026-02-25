'use client';

import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import CTASection from '@/components/CTASection/CTASection';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

const processNumbers = ['01', '02', '03', '04', '05', '06'];
const techIcons = ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Stripe', 'Prisma', 'FastAPI', 'Vercel'];

export default function Home() {
  useScrollReveal();
  const { t } = useLanguage();

  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={`${styles.heroBadge} reveal`}>
              <span className={styles.dot} />
              {t('hero.badge')}
            </div>
            <h1 className="reveal">
              {t('hero.title1')}
              <span className={styles.accent}>{t('hero.titleAccent')}</span>
            </h1>
            <p className={`${styles.heroSubtitle} reveal`}>
              {t('hero.subtitle')}
            </p>
            <div className={`${styles.heroCtas} reveal`}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                {t('hero.cta1')}
              </Link>
              <Link href="/work" className="btn btn-secondary btn-lg">
                {t('hero.cta2')}
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.heroGradient} aria-hidden="true" />
      </section>

      {/* Tech Marquee */}
      <section className={styles.techMarquee}>
        <div className={styles.marqueeTrack}>
          {[...techIcons, ...techIcons].map((tech, i) => (
            <span key={i} className={styles.marqueeItem}>{tech}</span>
          ))}
        </div>
      </section>

      {/* Metrics Bar */}
      <section className={styles.metrics}>
        <div className={`${styles.metric} reveal`}>
          <div className={styles.metricValue}>6+</div>
          <div className={styles.metricLabel}>{t('metrics.projects')}</div>
        </div>
        <div className={`${styles.metric} reveal`}>
          <div className={styles.metricValue}>6+</div>
          <div className={styles.metricLabel}>{t('metrics.stacks')}</div>
        </div>
        <div className={`${styles.metric} reveal`}>
          <div className={styles.metricValue}>3+</div>
          <div className={styles.metricLabel}>{t('metrics.industries')}</div>
        </div>
        <div className={`${styles.metric} reveal`}>
          <div className={styles.metricValue}>100%</div>
          <div className={styles.metricLabel}>{t('metrics.opensource')}</div>
        </div>
      </section>

      {/* Featured Work */}
      <section className={styles.featuredWork}>
        <div className="container">
          <div className={`${styles.sectionHeader} reveal`}>
            <p className={styles.sectionLabel}>{t('featured.label')}</p>
            <h2>{t('featured.title')}</h2>
            <p>{t('featured.desc')}</p>
          </div>
          <div className={`${styles.projectsGrid} stagger`}>
            {featured.map((project) => (
              <Link key={project.slug} href={`/work/${project.slug}`} className={`card ${styles.projectCard} reveal`}>
                <div className={styles.projectImage}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className={styles.projectImg}
                  />
                  <div className={styles.projectOverlay}>
                    <span>{t('featured.viewCase')}</span>
                  </div>
                </div>
                <div className={styles.projectBody}>
                  <div className={styles.projectTags}>
                    <span className="badge">{project.industry}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className={styles.projectLinks}>
                    {project.github && (
                      <span className={styles.linkBadge}>GitHub</span>
                    )}
                    {project.liveUrl && (
                      <span className={styles.linkBadge}>Live Demo</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className={`${styles.viewAll} reveal`}>
            <Link href="/work" className="btn btn-secondary btn-lg">
              {t('featured.viewAll').replace('{count}', String(projects.length))}
            </Link>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className={styles.process}>
        <div className="container">
          <div className={`${styles.sectionHeader} reveal`}>
            <p className={styles.sectionLabel}>{t('process.label')}</p>
            <h2>{t('process.title')}</h2>
            <p>{t('process.desc')}</p>
          </div>
          <div className={`${styles.processGrid} stagger`}>
            {processNumbers.map((num) => (
              <div key={num} className={`${styles.processCard} reveal`}>
                <div className={styles.processNumber}>{num}</div>
                <h3>{t(`process.${num}.title`)}</h3>
                <p>{t(`process.${num}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
