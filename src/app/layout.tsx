import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Orbitron, Exo_2 } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { CommandPalette } from '@/components/command-palette'
import { ParticleBackground } from '@/components/particle-background'
import { ChatbotPlaceholder } from '@/components/chatbot-placeholder'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-ai',
})

const exo2 = Exo_2({
  subsets: ['latin'],
  variable: '--font-neural',
})

export const metadata: Metadata = {
  title: 'Chanatip Deemee - Portfolio of an AI/ML Engineer',
  description: 'Personal portfolio of an AI/ML engineer specializing in intelligent systems, cloud-native solutions, and human-AI interfaces.',
  keywords: ['AI', 'Machine Learning', 'Portfolio', 'Full Stack', 'Neural Networks'],
  authors: [{ name: 'Chanatip Deemee' }],
  creator: 'Chanatip Deemee',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://chanatip.dev',
    title: 'Chanatip Deemee - Portfolio of an AI/ML Engineer',
    description: 'Personal portfolio of an AI/ML engineer specializing in intelligent systems, cloud-native solutions, and human-AI interfaces.',
    siteName: 'Chanatip Deemee - Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chanatip Deemee - Portfolio of an AI/ML Engineer',
    description: 'Personal portfolio of an AI/ML engineer specializing in intelligent systems, cloud-native solutions, and human-AI interfaces.',
    creator: '@yourtwitterhandle',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${orbitron.variable} ${exo2.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="relative min-h-screen bg-background text-foreground">
            <ParticleBackground />
            <div className="relative z-10">
              {children}
              <CommandPalette />
              {/* <ChatbotPlaceholder /> */}
              <Toaster />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}