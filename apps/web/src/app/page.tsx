"use client";

import React from 'react'
import { Button, Typography, Container, Box, Card, CardContent, Switch, FormControlLabel } from '@mui/material'
import { ThemeDemo } from '@themeshare/ui-theme'
import { useWebThemeMode } from '../components/ThemeProvider'

function ThemeToggle() {
  const { mode, toggleMode } = useWebThemeMode()
  
  return (
    <FormControlLabel
      control={<Switch checked={mode === 'dark'} onChange={toggleMode} />}
      label={`${mode === 'light' ? 'Light' : 'Dark'} Mode`}
    />
  )
}

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom color="primary">
          Welcome to ThemeShare Web App
        </Typography>
        <Typography variant="h5" component="p" color="text.secondary" sx={{ mb: 3 }}>
          This is the main web application for the ThemeShare platform
        </Typography>
        <ThemeToggle />
      </Box>
      
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 3,
        mb: 4
      }}>
        <Card elevation={2}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Browse Themes
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Discover amazing themes created by the community
            </Typography>
            <Button variant="outlined" sx={{ mt: 2 }}>
              Explore Themes
            </Button>
          </CardContent>
        </Card>
        
        <Card elevation={2}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Share Your Work
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Upload and share your creative themes with others
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }}>
              Upload Theme
            </Button>
          </CardContent>
        </Card>
        
        <Card elevation={2}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Community
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Connect with creators and get inspired
            </Typography>
            <Button variant="outlined" color="secondary" sx={{ mt: 2 }}>
              Join Community
            </Button>
          </CardContent>
        </Card>
      </Box>
      
      <ThemeDemo title="Web Application" />
    </Container>
  )
}