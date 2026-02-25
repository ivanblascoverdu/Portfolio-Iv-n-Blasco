'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Footer.module.css';

export default function Footer() {
    const { t } = useLanguage();
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerInner}`}>
                <div className={styles.brand}>
                    <Link href="/" className="logo" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', letterSpacing: '-0.03em' }}>
                        ivan<span style={{ color: 'var(--accent)' }}>.</span>dev
                    </Link>
                    <p>{t('footer.tagline')}</p>
                </div>

                <div>
                    <h4 className={styles.columnTitle}>{t('footer.nav')}</h4>
                    <div className={styles.columnLinks}>
                        <Link href="/work">{t('nav.work')}</Link>
                        <Link href="/services">{t('nav.services')}</Link>
                        <Link href="/about">{t('nav.about')}</Link>
                        <Link href="/contact">{t('nav.contact')}</Link>
                    </div>
                </div>

                <div>
                    <h4 className={styles.columnTitle}>{t('footer.legal')}</h4>
                    <div className={styles.columnLinks}>
                        <Link href="/privacy">{t('footer.privacy')}</Link>
                        <Link href="/terms">{t('footer.terms')}</Link>
                    </div>
                </div>
            </div>

            <div className={`container ${styles.bottom}`}>
                <span className={styles.copyright}>{t('footer.copyright').replace('{year}', String(year))}</span>
                <div className={styles.socials}>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        GitHub
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        LinkedIn
                    </a>
                </div>
            </div>
        </footer>
    );
}
