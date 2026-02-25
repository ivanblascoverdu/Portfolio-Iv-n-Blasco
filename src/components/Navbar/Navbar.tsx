'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { lang, setLang, t } = useLanguage();
    const pathname = usePathname();

    const navItems = [
        { label: t('nav.work'), href: '/work' },
        { label: t('nav.services'), href: '/services' },
        { label: t('nav.about'), href: '/about' },
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const toggleLang = () => setLang(lang === 'en' ? 'es' : 'en');

    return (
        <>
            <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} aria-label="Main navigation">
                <div className={styles.navInner}>
                    <Link href="/" className={styles.logo} aria-label="Home">
                        ivan<span>.</span>dev
                    </Link>

                    <div className={styles.navLinks}>
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className={styles.navActions}>
                        <button
                            className={styles.langToggle}
                            onClick={toggleLang}
                            aria-label={`Switch to ${lang === 'en' ? 'Spanish' : 'English'}`}
                            title={`Switch to ${lang === 'en' ? 'Español' : 'English'}`}
                        >
                            {lang === 'en' ? '🇪🇸' : '🇬🇧'}
                        </button>

                        <button
                            className={styles.themeToggle}
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>

                        <Link href="/contact" className={`btn btn-primary btn-sm ${styles.cta}`}>
                            {t('nav.bookCall')}
                        </Link>

                        <button
                            className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </nav>

            <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`} role="dialog" aria-label="Mobile navigation">
                {navItems.map((item) => (
                    <Link key={item.href} href={item.href} className={styles.mobileLink}>
                        {item.label}
                    </Link>
                ))}
                <Link href="/contact" className={styles.mobileLink}>
                    {t('nav.contact')}
                </Link>
                <div className={styles.mobileCta}>
                    <Link href="/contact" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                        {t('nav.bookCall')}
                    </Link>
                </div>
            </div>
        </>
    );
}
