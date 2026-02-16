import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import './globals.css'

const figtree = Figtree({ 
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CaseShift - Convert Text Between Programming Cases',
  description: 'Instantly convert text between camelCase, snake_case, PascalCase, kebab-case and more. Real-time conversion with clipboard auto-copy.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className={`${figtree.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}