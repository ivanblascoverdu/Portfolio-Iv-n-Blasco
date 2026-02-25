import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import CustomCursor from "@/components/CustomCursor/CustomCursor";
import { generateWebsiteSchema, generatePersonSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    default: "Ivan — Full-Stack Developer · Building Web Apps That Drive Results",
    template: "%s — Ivan Dev",
  },
  description:
    "I design and develop high-performance web applications for businesses. Explore my work and let's build something great.",
  metadataBase: new URL("https://ivandev.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ivan Dev",
    title: "Ivan — Full-Stack Developer · Building Web Apps That Drive Results",
    description:
      "I design and develop high-performance web applications for businesses. Explore my work and let's build something great.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ivan — Full-Stack Developer",
    description:
      "I design and develop high-performance web applications for businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme) { document.documentElement.setAttribute('data-theme', theme); }
                  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonSchema()) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <CustomCursor />
            <a href="#main-content" className="skip-nav">
              Skip to main content
            </a>
            <Navbar />
            <main id="main-content" style={{ paddingTop: "var(--nav-height)" }}>
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
