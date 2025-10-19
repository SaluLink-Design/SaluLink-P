import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SaluLink Chronic Treatment App',
  description: 'Intelligent medical coding and treatment protocol system for chronic conditions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
