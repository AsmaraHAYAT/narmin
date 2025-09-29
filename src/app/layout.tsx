import './globals.css'
import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Education Hub',
  description: 'A knowledge sharing platform'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="site-nav">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          © {new Date().getFullYear()} Education Hub
        </footer>
      </body>
    </html>
  )
}
