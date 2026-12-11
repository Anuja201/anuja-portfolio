import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'Anuja Vijay Herwade — AI Engineer & Full-Stack Developer',
  description:
    'Portfolio of Anuja Vijay Herwade, an AI Engineer & Full-Stack Developer building intelligent AI systems, OCR pipelines, and scalable web applications with Python, FastAPI, Flask, React, and Node.js.',
  generator: 'v0.app',
  authors: [{ name: 'Anuja Vijay Herwade' }],
  keywords: ['Anuja Herwade', 'AI Engineer', 'Full-Stack Developer', 'Python', 'FastAPI', 'Flask', 'React', 'Portfolio'],
  openGraph: {
    title: 'Anuja Vijay Herwade — AI Engineer & Full-Stack Developer',
    description: 'I build intelligent AI systems & scalable full-stack web applications.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#060d1a',
}

const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
