import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: '오늘 뭐해?',
  description: '지금 기분에 딱 맞는 장소와 콘텐츠를 추천해드려요',
  openGraph: {
    title: '오늘 뭐해?',
    description: '지금 기분에 딱 맞는 장소와 콘텐츠를 추천해드려요',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full bg-[#fffbf5]">
        <Navigation />
        <main className="md:pt-16 pb-20 md:pb-0">
          {children}
        </main>
      </body>
    </html>
  )
}
