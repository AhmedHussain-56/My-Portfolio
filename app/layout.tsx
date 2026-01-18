import React from "react"
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ahmed Hussain | Software Developer',
  description: 'Final-year B.Tech CSE student skilled in C, Python, Java, and Flutter. Experienced in developing mobile and web applications with a strong focus on performance, clean UI design, and user experience.',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
