import React from 'react'
import './globals.css'
import '@themeshare/ui-theme/theme.css'
import type { Metadata } from 'next'
import { WebThemeProvider } from '../components/ThemeProvider'

export const metadata: Metadata = {
  title: 'ThemeShare - Web App',
  description: 'Main web application for ThemeShare platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <WebThemeProvider>
          {children}
        </WebThemeProvider>
      </body>
    </html>
  )
}