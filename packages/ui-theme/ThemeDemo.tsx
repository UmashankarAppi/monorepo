"use client";

import React from 'react'
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Chip,
  useTheme 
} from '@mui/material'

interface ThemeDemoProps {
  title: string
}

export function ThemeDemo({ title }: ThemeDemoProps) {
  const theme = useTheme()

  return (
    <Card elevation={3} sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          🎨 {title} - Theme Demonstration
        </Typography>
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="body1" paragraph>
            This component demonstrates the shared theme system across the monorepo:
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
            <Chip 
              label={`Primary Color: ${theme.palette.primary.main}`} 
              style={{ backgroundColor: theme.palette.primary.main, color: 'white' }}
            />
            <Chip 
              label={`Secondary Color: ${theme.palette.secondary.main}`} 
              style={{ backgroundColor: theme.palette.secondary.main, color: 'white' }}
            />
          </Box>

          <Typography variant="body2" color="text.secondary" paragraph>
            • Theme tokens are defined in <code>@themeshare/ui-theme/tokens.ts</code><br/>
            • Material-UI themes are in <code>@themeshare/ui-theme/theme.ts</code><br/>
            • Each app handles its own theme switching independently<br/>
            • Theme switching persists in localStorage per app
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button variant="contained" color="primary">
              Primary Button
            </Button>
            <Button variant="contained" color="secondary">
              Secondary Button
            </Button>
            <Button variant="outlined" color="error">
              Error Button
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}