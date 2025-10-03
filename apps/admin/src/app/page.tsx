"use client";

import React from 'react'
import { 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Button, 
  Box,
  Switch,
  FormControlLabel
} from '@mui/material'
import { ThemeDemo } from '@themeshare/ui-theme'
import { useAdminThemeMode } from '../components/ThemeProvider'

function ThemeToggle() {
  const { mode, toggleMode } = useAdminThemeMode()
  
  return (
    <FormControlLabel
      control={<Switch checked={mode === 'dark'} onChange={toggleMode} />}
      label={`${mode === 'light' ? 'Light' : 'Dark'} Mode`}
    />
  )
}

export default function AdminDashboard() {
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" color="primary">
          Dashboard Overview
        </Typography>
        <ThemeToggle />
      </Box>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Total Users
              </Typography>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                1,234
              </Typography>
              <Typography variant="body2" color="success.main">
                +12% from last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Total Themes
              </Typography>
              <Typography variant="h4" color="secondary" sx={{ fontWeight: 'bold' }}>
                567
              </Typography>
              <Typography variant="body2" color="success.main">
                +8% from last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Downloads
              </Typography>
              <Typography variant="h4" color="info.main" sx={{ fontWeight: 'bold' }}>
                45.6K
              </Typography>
              <Typography variant="body2" color="success.main">
                +23% from last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Revenue
              </Typography>
              <Typography variant="h4" color="warning.main" sx={{ fontWeight: 'bold' }}>
                $12.3K
              </Typography>
              <Typography variant="body2" color="success.main">
                +15% from last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" component="h2" gutterBottom color="primary">
          Quick Actions
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" color="primary" size="large">
            Manage Users
          </Button>
          <Button variant="contained" color="success" size="large">
            Review Themes
          </Button>
          <Button variant="contained" color="warning" size="large">
            View Reports
          </Button>
        </Box>
      </Box>

      <ThemeDemo title="Admin Dashboard" />
    </Box>
  )
}