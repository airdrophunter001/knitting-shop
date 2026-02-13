import type { Metadata, Viewport } from 'next'
import { Noto_Serif_KR, Noto_Sans_KR } from 'next/font/google'

import './globals.css'

const notoSerifKR = Noto_Serif_KR({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif',
})

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'JK | 손목에서 피어나는 차가움',
  description:
    'JK는 오프라인 공방의 따뜻함을 온라인으로 전하는 뜨개 브랜드입니다. 뜨개 키트, 온라인 클래스, 프리미엄 실을 만나보세요.',
}

export const viewport: Viewport = {
  themeColor: '#a0573b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSansKR.variable} ${notoSerifKR.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
