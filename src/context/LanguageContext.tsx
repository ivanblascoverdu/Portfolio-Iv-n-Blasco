'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Lang, getTranslation } from '@/i18n/translations';

interface LanguageContextType {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: 'en',
    setLang: () => { },
    t: (key) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLangState] = useState<Lang>('en');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Read from localStorage, fallback to browser language
        const stored = localStorage.getItem('lang') as Lang | null;
        if (stored && (stored === 'en' || stored === 'es')) {
            setLangState(stored);
        } else {
            const browserLang = navigator.language.startsWith('es') ? 'es' : 'en';
            setLangState(browserLang);
        }
        setMounted(true);
    }, []);

    const setLang = useCallback((newLang: Lang) => {
        setLangState(newLang);
        localStorage.setItem('lang', newLang);
        document.documentElement.setAttribute('lang', newLang);
    }, []);

    const t = useCallback(
        (key: string): string => getTranslation(lang, key),
        [lang]
    );

    // Update html lang attribute on mount
    useEffect(() => {
        if (mounted) {
            document.documentElement.setAttribute('lang', lang);
        }
    }, [lang, mounted]);

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within LanguageProvider');
    return context;
}
