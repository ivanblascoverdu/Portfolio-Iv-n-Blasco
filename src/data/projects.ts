export interface Project {
    slug: string;
    title: string;
    summary: string;
    description: string;
    industry: string;
    tags: string[];
    image: string;
    github?: string;
    liveUrl?: string;
    results: { label: string; value: string }[];
    problem: string;
    approach: string;
    phases: { name: string; description: string }[];
    deliverables: string[];
    testimonial?: {
        quote: string;
        name: string;
        role: string;
        company: string;
    };
}

export const projects: Project[] = [
    {
        slug: 'lumiere-hotels',
        title: 'Lumière Hotels',
        summary: 'Full-stack hotel booking platform with Stripe payments, 3D hero animations, and admin dashboard.',
        description: 'A complete hotel booking system featuring a 4-step booking wizard, secure Stripe checkout with webhooks, Google OAuth authentication, admin panel with KPIs, and automated email confirmations.',
        industry: 'Hospitality',
        tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'Supabase', 'Three.js'],
        image: '/projects/lumiere-hotels.png',
        github: 'https://github.com/ivanblascoverdu/hotel',
        liveUrl: 'https://hotel-kohl-seven.vercel.app',
        results: [
            { label: 'Booking Wizard', value: '4 Steps' },
            { label: 'Payment', value: 'Stripe' },
            { label: 'Auth', value: 'OAuth' },
            { label: 'Admin Panel', value: 'Full KPIs' },
        ],
        problem: 'Hotels need a modern, trustworthy booking experience that handles secure payments, real-time availability, seasonal pricing, and admin management — all in one platform.',
        approach: 'Built a full-stack Next.js application with Prisma ORM on Supabase (PostgreSQL). Integrated Stripe for secure payments with webhook-based confirmation, Google OAuth for frictionless login, Resend for transactional emails, and a Three.js animated hero for a premium first impression.',
        phases: [
            { name: 'Discovery', description: 'Defined booking flow requirements, payment integration points, and admin dashboard KPIs.' },
            { name: 'Strategy', description: 'Designed database schema with Prisma (Users, Hotels, Rooms, Seasons, Bookings, Reviews), planned API routes and Stripe webhooks.' },
            { name: 'Design', description: 'Created a dark-themed UI with gold accents, responsive layout, 3D Three.js hero animation, and dark/light mode toggle.' },
            { name: 'Development', description: 'Built 4-step booking wizard, Stripe checkout, Google OAuth, admin dashboard with stats, and automated email notifications via Resend.' },
            { name: 'Launch', description: 'Deployed to Vercel with Supabase PostgreSQL, configured Stripe webhooks, DNS, and SSL.' },
            { name: 'Optimization', description: 'Added SEO (meta, sitemap, OG), responsive hamburger menu, and review/rating system.' },
        ],
        deliverables: [
            'Full-stack booking platform with 4-step wizard',
            'Stripe payment integration with webhook confirmation',
            'Google OAuth + email/password authentication',
            'Admin dashboard with KPIs and booking management',
            'Automated email notifications (confirmation, cancellation)',
            'Three.js 3D animated hero section',
            'Dark/Light mode with responsive design',
        ],
    },
    {
        slug: 'facturapyme',
        title: 'FacturaPYME',
        summary: 'Complete clinic management and invoicing system with real-time financial dashboard and PDF generation.',
        description: 'A comprehensive business management platform for clinics featuring dashboards, invoicing with PDF export, appointment scheduling, patient management, expense tracking, and analytics.',
        industry: 'Healthcare / SaaS',
        tags: ['Next.js 16', 'React 19', 'TypeScript', 'Zustand', 'Chart.js', 'PDF Generation'],
        image: '/projects/facturapyme.png',
        github: 'https://github.com/ivanblascoverdu/facturacion',
        liveUrl: 'https://facturacion-sigma.vercel.app',
        results: [
            { label: 'Modules', value: '8+' },
            { label: 'PDF Export', value: 'Auto' },
            { label: 'Analytics', value: 'Real-time' },
            { label: 'Keyboard Shortcuts', value: '4+' },
        ],
        problem: 'Small clinics and SMEs need an affordable, easy-to-use system to manage invoicing, appointments, expenses, and patient records — without the complexity and cost of enterprise ERP solutions.',
        approach: 'Built a single-page application using Next.js 16 with Zustand for state management. Features include professional PDF invoice generation, interactive Chart.js dashboards, appointment scheduling with auto-invoicing, CSV data import, and keyboard shortcuts for power users.',
        phases: [
            { name: 'Discovery', description: 'Researched clinic workflows: invoicing cycles, appointment management, financial reporting needs.' },
            { name: 'Strategy', description: 'Designed modular architecture: Dashboard, Invoices, Appointments, Patients, Expenses, Analytics, Import, Settings.' },
            { name: 'Design', description: 'Created a clean white/blue UI with Tailwind CSS, responsive sidebar navigation, and data-rich dashboard cards.' },
            { name: 'Development', description: 'Built 8 modules with real-time calculations, PDF generation via @react-pdf/renderer, Chart.js analytics, and CSV import with auto-column detection.' },
            { name: 'Launch', description: 'Deployed to Vercel with environment variables and production build optimizations.' },
            { name: 'Optimization', description: 'Added keyboard shortcuts (⌘K, ⌘N, ⌘P), smart alerts for overdue payments, and no-show tracking.' },
        ],
        deliverables: [
            'Financial dashboard with real-time KPIs and alerts',
            'Professional PDF invoice generation and management',
            'Appointment scheduling with auto-invoicing on completion',
            'Patient database with visit history and statistics',
            'Expense tracking with category analysis',
            'CSV data import with automatic column detection',
            'Interactive analytics with Chart.js visualizations',
        ],
    },
    {
        slug: 'mindbalance',
        title: 'MindBalance',
        summary: 'Mental health platform for young adults with therapeutic programs, teleconsultation, and progress tracking.',
        description: 'A comprehensive mental health platform featuring guided therapeutic programs, psychoeducational library, community forums, video teleconsultations, and personalized progress tracking with weekly statistics.',
        industry: 'Healthcare / Mental Health',
        tags: ['React 18', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Material-UI', 'Framer Motion'],
        image: '/projects/mindbalance.png',
        github: 'https://github.com/ivanblascoverdu/mindbalance',
        results: [
            { label: 'Programs', value: '4+' },
            { label: 'Teleconsulting', value: 'E2E Encrypted' },
            { label: 'Community', value: 'Moderated' },
            { label: 'Tracking', value: 'Weekly Stats' },
        ],
        problem: 'Young people often struggle to access mental health support that is affordable, stigma-free, and available on-demand. Traditional therapy has long wait times and limited accessibility.',
        approach: 'Built a full-stack platform with React + Material-UI frontend and Node.js/Express/MongoDB backend. Implemented structured therapeutic programs (Mindfulness, Emotional Management, Sleep Hygiene, Stress Reduction), end-to-end encrypted teleconsultations, a moderated community forum, and a psychoeducational content library.',
        phases: [
            { name: 'Discovery', description: 'Researched youth mental health needs, identified key therapeutic approaches, and defined user personas.' },
            { name: 'Strategy', description: 'Planned platform architecture: therapeutic programs flow, teleconsultation system, community moderation, and progress tracking.' },
            { name: 'Design', description: 'Created a calming UI with purple/teal gradients, smooth Framer Motion animations, and accessible design following WCAG guidelines.' },
            { name: 'Development', description: 'Built therapeutic program engine with step-by-step sessions, video consultation booking, community forum with moderation, and progress tracking with charts.' },
            { name: 'Launch', description: 'Deployed frontend to Vercel and backend to Render with MongoDB Atlas database.' },
            { name: 'Optimization', description: 'Added weekly progress exports, consistency streaks, crisis resources, and optimized mobile responsiveness.' },
        ],
        deliverables: [
            'Therapeutic programs with interactive sessions (Mindfulness, CBT, Sleep, Stress)',
            'Teleconsultation system with E2E encryption',
            'Psychoeducational content library (articles, audio, video)',
            'Community forum with moderation and safety features',
            'Progress tracking with weekly statistics and emotional charts',
            'JWT authentication with role-based access control',
        ],
    },
    {
        slug: 'lifeflow',
        title: 'LifeFlow',
        summary: 'Productivity and habit tracking app with streak management, time blocking, and advanced analytics.',
        description: 'A personal productivity platform with habit tracking and streak management, goal setting with progress visualization, time blocking, weekly/monthly analytics, and real-time notifications via Socket.io.',
        industry: 'Productivity / SaaS',
        tags: ['React 18', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'Zustand', 'Recharts'],
        image: '/projects/lifeflow.png',
        github: 'https://github.com/ivanblascoverdu/lifeflow',
        results: [
            { label: 'Habit Tracking', value: 'Streaks' },
            { label: 'Time Blocking', value: 'Visual' },
            { label: 'Real-time', value: 'Socket.io' },
            { label: 'Analytics', value: 'Weekly/Monthly' },
        ],
        problem: 'Productivity apps are either too simple (just a to-do list) or too complex (enterprise project management). There\'s a gap for individuals who want structured habit tracking, goal setting, and time analysis in one place.',
        approach: 'Built a real-time productivity platform with React + TypeScript frontend and Node.js/Express/PostgreSQL backend. Implemented habit tracking with streak logic, visual time blocking calendar, goal management with progress bars, and Recharts-powered analytics dashboards. Socket.io provides instant updates and smart reminders.',
        phases: [
            { name: 'Discovery', description: 'Studied productivity methodologies (atomic habits, time blocking, OKRs), defined core feature set.' },
            { name: 'Strategy', description: 'Designed PostgreSQL schema for habits, goals, time blocks, and analytics. Planned real-time architecture with Socket.io.' },
            { name: 'Design', description: 'Created a dark-themed UI with vibrant green/blue accents, progress rings, and data-dense but clean dashboard layout.' },
            { name: 'Development', description: 'Built habit engine with streak calculations, time blocking calendar, goal tracker, and Recharts analytics. Integrated Socket.io for real-time notifications.' },
            { name: 'Launch', description: 'Deployed with JWT authentication, PostgreSQL on cloud, and frontend on Vercel.' },
            { name: 'Optimization', description: 'Added weekly/monthly reports, smart reminders, focus mode, and performance optimizations.' },
        ],
        deliverables: [
            'Habit tracking system with streak management and reminders',
            'Visual time blocking calendar with drag-and-drop',
            'Goal setting with progress visualization (progress bars, rings)',
            'Advanced analytics dashboard with Recharts',
            'Real-time notifications via Socket.io',
            'JWT authentication with secure session management',
        ],
    },
    {
        slug: 'nutritrack',
        title: 'NutriTrack Pro',
        summary: 'Nutrition tracking and automated diet plan generator with macro calculations and meal planning.',
        description: 'A diet tracking application that calculates personalized nutritional goals, generates balanced meal plans from user-selected foods, and tracks daily macronutrient intake with visual progress indicators.',
        industry: 'Health & Wellness',
        tags: ['React', 'TypeScript', 'Nutrition API', 'Data Visualization', 'PWA'],
        image: '/projects/nutritrack.png',
        github: 'https://github.com/ivanblascoverdu/dietTracker',
        liveUrl: 'https://ivanblascoverdu.github.io/dietTracker/',
        results: [
            { label: 'Diet Generator', value: 'Automated' },
            { label: 'Macros', value: 'P/C/F Tracking' },
            { label: 'Meal Plans', value: 'Multi-day' },
            { label: 'Deployment', value: 'GitHub Pages' },
        ],
        problem: 'People who want to improve their nutrition often lack the knowledge to create balanced meal plans that meet their caloric and macronutrient goals. Existing apps are too complex or require paid subscriptions.',
        approach: 'Built a client-side React application that lets users select their preferred foods, then algorithmically generates balanced meal plans matching their calculated nutritional targets. Features daily/multi-day generation, macro progress bars, and the ability to save plans for future reference.',
        phases: [
            { name: 'Discovery', description: 'Researched nutritional science, macro calculation formulas (Harris-Benedict, Mifflin-St Jeor), and user diet preferences.' },
            { name: 'Strategy', description: 'Designed food database schema, diet generation algorithm, and multi-day meal plan architecture.' },
            { name: 'Design', description: 'Created a clean green/white health-focused UI with calorie rings, macro progress bars, and meal plan cards.' },
            { name: 'Development', description: 'Built the diet generation engine, food selection interface, macro tracking dashboard, and meal plan save/load functionality.' },
            { name: 'Launch', description: 'Deployed as a static site to GitHub Pages with automated CI/CD.' },
            { name: 'Optimization', description: 'Added multi-day plan generation, improved algorithm accuracy, and optimized mobile experience.' },
        ],
        deliverables: [
            'Automated diet plan generator based on user food preferences',
            'Personalized macro/calorie goal calculator',
            'Daily macronutrient tracking with visual progress',
            'Multi-day meal plan generation and saving',
            'Food database with nutritional information',
            'Responsive PWA deployed to GitHub Pages',
        ],
    },
    {
        slug: 'business-template',
        title: 'Professional Business Template',
        summary: 'Premium dark-themed business landing page template with glassmorphism, booking system, and FastAPI backend.',
        description: 'A modern, premium business website template featuring glassmorphism design, dark mode, smooth animations, service catalogue, booking system frontend, and contact form — all powered by FastAPI for blazing-fast performance.',
        industry: 'Web Development / Template',
        tags: ['FastAPI', 'Python', 'HTML/CSS', 'Glassmorphism', 'Responsive', 'Dark Mode'],
        image: '/projects/business-template.png',
        github: 'https://github.com/ivanblascoverdu/business_template',
        results: [
            { label: 'Backend', value: 'FastAPI' },
            { label: 'Design', value: 'Glassmorphism' },
            { label: 'Pages', value: '4 Sections' },
            { label: 'Performance', value: 'Ultra-fast' },
        ],
        problem: 'Small businesses need a professional web presence quickly, but most templates are either too generic, too expensive, or require complex CMS setup. They need something modern, fast, and easy to customize.',
        approach: 'Built a lightweight yet premium landing page template on FastAPI — one of Python\'s fastest frameworks. The design uses glassmorphism, gradient accents, and smooth CSS animations for a high-end feel. Easy customization through CSS variables and Jinja2 templates.',
        phases: [
            { name: 'Discovery', description: 'Analyzed modern business website trends: glassmorphism, dark themes, animated CTAs, trust signals.' },
            { name: 'Strategy', description: 'Defined page structure: Hero, Services, Booking form, Contact. Chose FastAPI for speed and simplicity.' },
            { name: 'Design', description: 'Created a dark-themed design with purple-to-blue gradients, glassmorphic cards, and smooth hover animations.' },
            { name: 'Development', description: 'Built with FastAPI, Jinja2 templates, and vanilla CSS. Service catalogue, booking form frontend, and responsive layout.' },
            { name: 'Launch', description: 'Packaged as a standalone template with pip install + python main.py deployment.' },
            { name: 'Optimization', description: 'Made fully customizable via CSS :root variables. Added SEO meta tags and mobile-first responsive breakpoints.' },
        ],
        deliverables: [
            'Premium dark-themed landing page with glassmorphism design',
            'Service catalogue with animated cards',
            'Booking system frontend (form ready for backend integration)',
            'Contact form with validation',
            'FastAPI backend for ultra-fast serving',
            'Easy customization via CSS variables',
        ],
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}
