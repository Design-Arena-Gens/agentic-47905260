import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Passive Income Analyzer - AI-Powered Revenue Strategy',
  description: 'Comprehensive analysis of passive income opportunities rated by difficulty, skills, and revenue potential',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
