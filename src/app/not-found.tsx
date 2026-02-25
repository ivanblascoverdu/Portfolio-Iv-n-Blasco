import Link from 'next/link';

export default function NotFound() {
    return (
        <section style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'calc(100vh - var(--nav-height) - 200px)',
            textAlign: 'center',
            padding: 'var(--space-9) var(--space-5)',
        }}>
            <h1 style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.05em', lineHeight: 1 }}>
                404
            </h1>
            <h2 style={{ marginTop: 'var(--space-4)', marginBottom: 'var(--space-3)' }}>
                Page not found
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-6)', maxWidth: 400 }}>
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <Link href="/" className="btn btn-primary btn-lg">
                Back to Home
            </Link>
        </section>
    );
}
