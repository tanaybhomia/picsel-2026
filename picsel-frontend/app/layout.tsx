import type { Metadata, Viewport } from 'next'
import { assetPath } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  title: 'PICSEL — Three Worlds. One Big Idea. | VESIT-MCA Hackathon',
  description:
    'PICSEL is an original Minecraft-themed student hackathon platform presented by VESIT-MCA and SPICE. Explore Overworld challenges, forge solutions in the Nether, and innovate beyond boundaries in The End.',
  generator: 'PICSEL Engine',
  openGraph: {
    title: 'PICSEL — Three Worlds. One Big Idea.',
    description: 'Explore Overworld, build in the Nether, and innovate in The End. An epic Minecraft-themed hackathon at VESIT.',
    type: 'website',
  },
  icons: {
    icon: [{ url: assetPath('/icon.svg'), type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0d13',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-[#0b0d13] text-[#f3f5fa]">
      <body className="antialiased font-sans selection:bg-[#77c73a]/30 selection:text-white">
        {children}
      </body>
    </html>
  )
}
