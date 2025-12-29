import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ethiopian Food Recipes - Authentic Traditional Dishes',
  description: 'Discover authentic Ethiopian recipes and traditional cooking methods. Explore delicious dishes like Doro Wat, Injera, Tibs, and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}

