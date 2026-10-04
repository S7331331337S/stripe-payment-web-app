import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { AppShell } from '@/components/app-shell'
import { AppUIProvider } from '@/components/app-ui'
import { CartProvider } from '@/components/cart-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeScript } from '@/components/theme-script'
import { THEME_COLOR_DARK, THEME_COLOR_LIGHT } from '@/lib/theme'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: "Mstrmnd | Clinical Research Supply",
  description: 'A considered catalog of research compounds with clear detail sheets and secure checkout.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    siteName: "G's Stock",
    title: "G's Stock | Clinical Research Supply",
    description: 'A considered catalog of research compounds with clear detail sheets and secure checkout.',
  },
  twitter: {
    card: 'summary_large_image',
    title: "G's Stock | Clinical Research Supply",
    description: 'A considered catalog of research compounds with clear detail sheets and secure checkout.',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: "Mstrmnd",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icon', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR_LIGHT },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR_DARK },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeScript />
        <ThemeProvider>
          <CartProvider>
            <AppUIProvider>
              <AppShell>{children}</AppShell>
            </AppUIProvider>
          </CartProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
