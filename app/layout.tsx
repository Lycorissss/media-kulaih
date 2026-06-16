import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import WhatsAppButton from '@/components/whatsapp-button'
import SmoothScroll from '@/components/smooth-scroll'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'MEDIA KULIAH - Mitra Akademik Terpercaya',
  description: 'Pendampingan profesional untuk penelitian, publikasi ilmiah, dan penerbitan buku. Pengalaman lebih dari satu dekade melayani akademisi Indonesia.',
  keywords: ['Media Kuliah', 'Publikasi Ilmiah', 'Penelitian', 'Penerbitan Buku', 'Jurnal Nasional Terakreditasi', 'Sinta', 'Scopus', 'Konsultasi Akademik'],
  authors: [{ name: 'Media Kuliah' }],
  creator: 'Media Kuliah',
  publisher: 'Media Kuliah',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    title: 'MEDIA KULIAH - Mitra Akademik Terpercaya',
    description: 'Pendampingan profesional untuk penelitian, publikasi ilmiah, dan penerbitan buku.',
    url: 'https://mediakuliah.com',
    siteName: 'Media Kuliah',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  verification: {
    google: 'TAMBAHKAN_KODE_VERIFIKASI_GOOGLE_ANDA_DISINI', // Ganti dengan kode dari Google Search Console
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        <SmoothScroll>
          {children}
          <WhatsAppButton />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </SmoothScroll>
      </body>
    </html>
  )
}
