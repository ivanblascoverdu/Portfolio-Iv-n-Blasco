import { Project } from '@/data/projects';

const BASE_URL = 'https://ivandev.com';

export function generatePersonSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Ivan',
        url: BASE_URL,
        jobTitle: 'Full-Stack Web Developer',
        sameAs: [
            'https://github.com',
            'https://linkedin.com',
        ],
        knowsAbout: [
            'Web Development',
            'React',
            'Next.js',
            'TypeScript',
            'UI/UX Design',
            'Full-Stack Development',
        ],
    };
}

export function generateServiceSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Ivan Dev',
        url: `${BASE_URL}/services`,
        description: 'Full-stack web development services for businesses — from strategy to launch and beyond.',
        provider: generatePersonSchema(),
        areaServed: 'Worldwide',
        serviceType: [
            'Web Application Development',
            'UI/UX Design',
            'Performance Optimization',
            'Technical Consulting',
        ],
    };
}

export function generateProjectSchema(project: Project) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        url: `${BASE_URL}/work/${project.slug}`,
        creator: generatePersonSchema(),
        genre: project.industry,
        keywords: project.tags.join(', '),
    };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}

export function generateWebsiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Ivan Dev',
        url: BASE_URL,
        description: 'Full-stack web development services for businesses.',
        author: generatePersonSchema(),
    };
}
