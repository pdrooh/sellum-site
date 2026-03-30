import type { Metadata, Viewport } from 'next'
import { Red_Hat_Text } from 'next/font/google'
import './globals.css'

const redHat = Red_Hat_Text({
  subsets: ['latin'],
  variable: '--font-red-hat',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  adjustFontFallback: true,
  preload: true,
})

export const viewport: Viewport = {
  themeColor: '#161BA9',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://sellum.app'),
  title: {
    default: 'Sellum | Plataforma de vendas B2B — funil completo',
    template: '%s | Sellum',
  },
  description:
    'Gerencie todo o funil de vendas B2B em uma única plataforma. Do primeiro contato ao fechamento, com controle total e mais conversão.',
  keywords: [
    'vendas B2B',
    'CRM',
    'funil de vendas',
    'gestão comercial',
    'pipeline de vendas',
    'automação comercial',
    'Sellum',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Sellum | Plataforma de vendas B2B',
    description:
      'Do primeiro contato ao fechamento: funil completo, dados centralizados e equipe alinhada.',
    type: 'website',
    locale: 'pt_BR',
    url: 'https://sellum.app',
    siteName: 'Sellum',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sellum | Plataforma de vendas B2B',
    description:
      'Funil B2B completo em uma única plataforma. Solicite uma demonstração.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${redHat.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
