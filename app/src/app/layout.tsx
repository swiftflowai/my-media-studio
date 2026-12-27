import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'My Media Studio',
  description: 'Manage your faceless YouTube and Instagram channels on auto-pilot.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  )
}
