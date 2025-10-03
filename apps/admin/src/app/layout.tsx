import React from 'react'
import './globals.css'
import '@themeshare/ui-theme/theme.css'
import type { Metadata } from 'next'
import { AdminThemeProvider } from '../components/ThemeProvider'
import { AppBar, Toolbar, Typography, Box } from '@mui/material'

export const metadata: Metadata = {
  title: 'ThemeShare - Admin Dashboard',
  description: 'Administrative dashboard for ThemeShare platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AdminThemeProvider>
          <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
              <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  ThemeShare Admin Dashboard
                </Typography>
              </Toolbar>
            </AppBar>
            <Box component="main" sx={{ p: 3 }}>
              {children}
            </Box>
          </Box>
        </AdminThemeProvider>
      </body>
    </html>
  )
}