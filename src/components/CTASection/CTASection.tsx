'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import styles from './CTASection.module.css';

interface CTASectionProps {
    titleKey?: string;
    descKey?: string;
    primaryLabelKey?: string;
    primaryHref?: string;
    secondaryLabelKey?: string;
    secondaryHref?: string;
}

export default function CTASection({
    titleKey = 'cta.title',
    descKey = 'cta.desc',
    primaryLabelKey = 'cta.primary',
    primaryHref = '/contact',
    secondaryLabelKey = 'cta.secondary',
    secondaryHref = '/work',
}: CTASectionProps) {
    const { t } = useLanguage();

    return (
        <section className={styles.ctaSection}>
            <div className="container">
                <h2>{t(titleKey)}</h2>
                <p>{t(descKey)}</p>
                <div className={styles.ctaButtons}>
                    <Link href={primaryHref} className="btn btn-primary btn-lg">
                        {t(primaryLabelKey)}
                    </Link>
                    {secondaryLabelKey && (
                        <Link href={secondaryHref} className="btn btn-secondary btn-lg">
                            {t(secondaryLabelKey)}
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
}
