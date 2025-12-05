import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { CustomCursor } from '@/components/CustomCursor'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Shreyas Sreenath | Full-Stack Engineer | AI Engineer',
  description: 'Computer Science student at Purdue University specializing in AI/ML, full-stack development, and data engineering.',
  keywords: ['Shreyas Sreenath', 'Full-Stack Engineer', 'AI Engineer', 'MLOps', 'Purdue University'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Shreyas Sreenath | Full-Stack Engineer | AI Engineer',
    description: 'Computer Science student at Purdue University specializing in AI/ML, full-stack development, and data engineering.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Shreyas Sreenath',
              jobTitle: 'Full-Stack Engineer | AI Engineer',
              email: 'ssreenat@purdue.edu',
              telephone: '(626)-400-3662',
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${monoFont.variable} font-sans`}>
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
