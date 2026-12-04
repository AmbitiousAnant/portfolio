import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Space_Grotesk } from 'next/font/google';
import { IDENTITY } from '@/data/portfolio';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://anantthakkur.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Anant Thakkur | AI/ML Developer & Backend Engineer',
  description:
    'Portfolio of Anant Thakkur — AI/ML developer focused on Python, LLM applications, agentic AI, backend engineering and real-world software products.',
  keywords: [
    'Anant Thakkur',
    'AI/ML Developer',
    'Python Backend Engineer',
    'Agentic AI',
    'LLM Applications',
    'FastAPI',
    'Machine Learning',
    'Next.js',
  ],
  authors: [{ name: IDENTITY.name, url: IDENTITY.github }],
  creator: IDENTITY.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Anant Thakkur | AI/ML Developer & Backend Engineer',
    description:
      'AI/ML developer focused on Python, LLM applications, agentic AI, backend engineering and real-world software products.',
    siteName: 'Anant Thakkur Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anant Thakkur | AI/ML Developer & Backend Engineer',
    description:
      'AI/ML developer focused on Python, LLM applications, agentic AI, backend engineering and real-world software products.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#070912',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: IDENTITY.name,
    description: IDENTITY.headline,
    email: `mailto:${IDENTITY.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delhi NCR',
      addressCountry: 'IN',
    },
    affiliation: {
      '@type': 'EducationalOrganization',
      name: IDENTITY.education.institution,
    },
    sameAs: [IDENTITY.github, IDENTITY.linkedin, IDENTITY.kaggle],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#070912] text-[#F5F7FF] antialiased selection:bg-[#65E7F5]/20 selection:text-[#F5F7FF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#F5F7FF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#070912]"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData),
          }}
        />
      </body>
    </html>
  );
}
