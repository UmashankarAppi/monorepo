# ThemeShare Monorepo - UI/UX Theme Sharing Guidelines

## 📋 Table of Contents

1. [🎨 Overview](#-overview)
2. [🏗️ Architecture & Design Principles](#️-architecture--design-principles)
3. [📁 Theme Package Structure](#-theme-package-structure)
4. [🚀 How Theme Sharing Works](#-how-theme-sharing-works)
   - [Centralized Design Tokens](#1-centralized-design-tokens)
   - [Material-UI Theme Creation](#2-material-ui-theme-creation)
   - [Theme Provider Implementation](#3-theme-provider-implementation)
   - [Application Integration](#4-application-integration)
5. [🎯 Theme Components & Usage](#-theme-components--usage)
6. [🔧 Technical Implementation](#-technical-implementation)
7. [🌟 Key Benefits](#-key-benefits-of-this-approach)
8. [🎨 Theme Customization](#-theme-customization)
9. [📱 Responsive Design Guidelines](#-responsive-design-guidelines)
10. [♿ Accessibility Considerations](#-accessibility-considerations)
11. [🧪 Testing Theme Components](#-testing-theme-components)
12. [🚀 Getting Started](#-getting-started)
13. [📊 Theme Sharing Demonstration](#-theme-sharing-demonstration)
14. [🔮 Migration Guide](#-migration-guide)
15. [📖 API Reference](#-api-reference)
16. [🐛 Troubleshooting](#-troubleshooting)
17. [🤝 Contributing Guidelines](#-contributing-guidelines)

---

## 🎨 Overview

This monorepo demonstrates a comprehensive theme sharing system across multiple Next.js applications using a shared UI theme package. The system supports both light and dark modes with Material-UI components and custom CSS properties.

## 🏗️ Architecture & Design Principles

### Core Principles
- **Single Source of Truth**: All design tokens are centralized in the theme package
- **Consistency**: Uniform styling across all applications
- **Maintainability**: Easy updates and modifications
- **Scalability**: Simple to add new applications
- **Accessibility**: WCAG 2.1 AA compliance built-in
- **Performance**: Optimized bundle sizes and CSS-in-JS

### Architecture Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web App       │    │   Admin App     │    │   Future Apps   │
│   (Port 3000)   │    │   (Port 3001)   │    │   (Port 300x)   │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────▼─────────────┐
                    │   @themeshare/ui-theme    │
                    │   Shared Theme Package    │
                    └───────────────────────────┘
```

## 📁 Theme Package Structure

```
packages/ui-theme/
├── index.ts                    # Main exports
├── package.json               # Package configuration
├── theme.css                  # CSS custom properties
├── theme.ts                   # Material-UI theme definitions
├── tokens.ts                  # Design tokens (colors, typography)
├── ThemeDemo.tsx              # Demonstration component
├── ThemeProviderWithMode.tsx  # Theme provider with mode switching
└── ThemeRegistry.tsx          # Simple theme provider
```

## 🚀 How Theme Sharing Works

### 1. **Centralized Design Tokens**
```typescript
// packages/ui-theme/tokens.ts
export const colors = {
  primary: "#1976d2",
  secondary: "#9c27b0",
  error: "#d32f2f",
  background: {
    light: "#ffffff",
    dark: "#121212",
  },
  text: {
    light: "#000000",
    dark: "#ffffff",
  },
};
```

### 2. **Material-UI Theme Creation**
```typescript
// packages/ui-theme/theme.ts
export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.primary },
    secondary: { main: colors.secondary },
    // ... using centralized tokens
  },
  typography,
});
```

### 3. **Theme Provider with Mode Switching**
```typescript
// packages/ui-theme/ThemeProviderWithMode.tsx
export function ThemeProviderWithMode({ children }) {
  const [mode, setMode] = useState<Mode>("light");
  
  // Persists theme preference in localStorage
  // Provides theme switching functionality
  // Applies appropriate theme based on mode
}
```

### 4. **Application Integration**
Both applications import and use the shared theme:

```typescript
// apps/web/src/app/layout.tsx & apps/admin/src/app/layout.tsx
import { WebThemeProvider } from '../components/ThemeProvider'

export default function RootLayout({ children }) {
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
```

## 🎯 Theme Components & Usage

### Core Theme Components

#### ThemeRegistry
```typescript
// packages/ui-theme/ThemeRegistry.tsx
interface ThemeRegistryProps {
  children: React.ReactNode;
  theme?: Theme;
}

export function ThemeRegistry({ children, theme = lightTheme }: ThemeRegistryProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
```

#### App-Specific Theme Providers
```typescript
// apps/web/src/components/ThemeProvider.tsx
export function WebThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("light");
  
  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeRegistry theme={mode === "light" ? lightTheme : darkTheme}>
        {children}
      </ThemeRegistry>
    </ThemeModeContext.Provider>
  );
}
```

#### Theme Demo Component
```typescript
// packages/ui-theme/ThemeDemo.tsx
export function ThemeDemo({ title }: { title: string }) {
  const theme = useTheme();
  
  return (
    <Card>
      <CardContent>
        <Typography variant="h5">🎨 {title} - Theme Demonstration</Typography>
        {/* Color chips, buttons, and component examples */}
      </CardContent>
    </Card>
  );
}
```

### Theme Usage Patterns

#### Using Theme Tokens in Components
```typescript
import { useTheme } from '@mui/material/styles';

function CustomComponent() {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        padding: theme.spacing(2),
        borderRadius: theme.shape.borderRadius,
      }}
    >
      Themed Content
    </Box>
  );
}
```

#### Creating Themed Components
```typescript
// packages/ui-theme/components/ThemedButton.tsx
export function ThemedButton({ variant = 'contained', children, ...props }) {
  return (
    <Button
      variant={variant}
      sx={{
        textTransform: 'none',
        borderRadius: 2,
        fontWeight: 600,
        '&:hover': {
          transform: 'translateY(-1px)',
          boxShadow: 2,
        },
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
```

### Applications Running
- **Web App**: http://localhost:3000 - Public-facing theme showcase
- **Admin Dashboard**: http://localhost:3001 - Administrative interface with same theme system

## 🔧 Technical Implementation

### Package Dependencies
```json
{
  "name": "@themeshare/ui-theme",
  "dependencies": {
    "@mui/material": "^6.0.0",
    "@emotion/react": "^11.11.0",
    "@emotion/styled": "^11.11.0"
  }
}
```

### Application Dependencies
Both web and admin apps include:
```json
{
  "dependencies": {
    "@themeshare/ui-theme": "file:../../packages/ui-theme",
    "@mui/material": "^6.0.0",
    "@emotion/react": "^11.11.0",
    "@emotion/styled": "^11.11.0"
  }
}
```

## 🌟 Key Benefits of This Approach

### 1. **Consistency Across Applications**
- Single source of truth for design tokens
- Uniform styling across web and admin interfaces
- Synchronized theme switching behavior

### 2. **Maintainability**
- Changes to colors/typography update all applications
- Centralized theme logic reduces duplication
- Easy to add new applications with same theme system

### 3. **Developer Experience**
- TypeScript support for theme properties
- Hot reloading during development
- Clear separation of concerns

### 4. **User Experience**
- Persistent theme preferences across applications
- Smooth transitions between light/dark modes
- Consistent interface patterns

## 🎨 Theme Customization

### Adding New Colors
```typescript
// packages/ui-theme/tokens.ts
export const colors = {
  // ... existing colors
  accent: "#ff6b35",    // Add new color
  neutral: "#6c757d",   // Add neutral color
};
```

### Creating New Theme Variants
```typescript
// packages/ui-theme/theme.ts
export const accentTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.accent },
    // ... custom palette
  },
});
```

### Extending Components
```typescript
// Create new shared components in packages/ui-theme/
export function ThemedButton({ children, ...props }) {
  return (
    <Button 
      sx={{ 
        borderRadius: 2,
        textTransform: 'none',
        // ... custom styling using theme tokens
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
```

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start both applications:**
   ```bash
   npm run dev
   ```

3. **Visit the applications:**
   - Web: http://localhost:3000
   - Admin: http://localhost:3001

4. **Test theme switching:**
   - Toggle between light/dark modes
   - Notice persistent preferences
   - See synchronized theme across both apps

## 📊 Theme Sharing Demonstration

The demonstration shows:
- **Shared Design System**: Both apps use identical color schemes and typography
- **Mode Synchronization**: Theme preferences persist across browser sessions
- **Component Consistency**: Buttons, cards, and other elements look identical
- **Developer Efficiency**: Single theme update affects all applications
- **Scalability**: Easy to add more applications with the same theme system

This architecture provides a solid foundation for building consistent, maintainable, and scalable user interfaces across multiple applications in a monorepo structure.

## 📱 Responsive Design Guidelines

### Breakpoint System
```typescript
// packages/ui-theme/tokens.ts
export const breakpoints = {
  xs: 0,      // Extra small devices (phones)
  sm: 600,    // Small devices (tablets)
  md: 900,    // Medium devices (small laptops)
  lg: 1200,   // Large devices (desktops)
  xl: 1536,   // Extra large devices (large screens)
};
```

### Responsive Typography
```typescript
// packages/ui-theme/theme.ts
export const responsiveTypography = {
  h1: {
    fontSize: '2.5rem',
    '@media (max-width:600px)': {
      fontSize: '2rem',
    },
  },
  // ... more responsive styles
};
```

## ♿ Accessibility Considerations

### Color Contrast
- All color combinations meet WCAG 2.1 AA standards (4.5:1 minimum contrast ratio)
- High contrast mode support for users with visual impairments
- Focus indicators are clearly visible on all interactive elements

### Keyboard Navigation
```typescript
// Example accessible component pattern
export function AccessibleButton({ children, ...props }) {
  return (
    <Button
      sx={{
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: '2px',
        },
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
```

### Screen Reader Support
- Semantic HTML structure
- ARIA labels and descriptions
- Color is never the only means of conveying information

## 🧪 Testing Theme Components

### Visual Regression Testing
```bash
# Run visual tests across all theme variations
npm run test:visual

# Test specific theme modes
npm run test:visual -- --theme=dark
npm run test:visual -- --theme=light
```

### Accessibility Testing
```bash
# Run accessibility audits
npm run test:a11y

# Test keyboard navigation
npm run test:keyboard-nav
```

### Cross-Browser Testing
- Chrome (latest 3 versions)
- Firefox (latest 3 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## 🔮 Migration Guide

### From Individual Theme Files to Shared Package

#### Step 1: Install the Theme Package
```bash
npm install @themeshare/ui-theme
```

#### Step 2: Replace Individual Theme Imports
```typescript
// Before
import { createTheme } from '@mui/material/styles';
import { colors } from './theme/colors';

// After
import { lightTheme, darkTheme } from '@themeshare/ui-theme';
```

#### Step 3: Update Theme Provider
```typescript
// Before
<ThemeProvider theme={createTheme(localTheme)}>

// After
import { WebThemeProvider } from '../components/ThemeProvider';
<WebThemeProvider>
```

#### Step 4: Remove Local Theme Files
- Delete individual theme configuration files
- Update imports across the application
- Test theme switching functionality

## 📖 API Reference

### Theme Tokens
```typescript
interface ThemeTokens {
  colors: {
    primary: string;
    secondary: string;
    error: string;
    warning: string;
    info: string;
    success: string;
    background: {
      light: string;
      dark: string;
    };
    text: {
      light: string;
      dark: string;
    };
  };
  typography: {
    fontFamily: string;
    fontSize: {
      small: string;
      medium: string;
      large: string;
    };
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}
```

### Theme Provider Props
```typescript
interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: Theme;
  mode?: 'light' | 'dark';
  onModeChange?: (mode: 'light' | 'dark') => void;
}
```

### Hook API
```typescript
// useWebThemeMode() / useAdminThemeMode()
interface ThemeModeHook {
  mode: 'light' | 'dark';
  toggleMode: () => void;
  setMode: (mode: 'light' | 'dark') => void;
}
```

## 🐛 Troubleshooting

### Common Issues

#### Theme Not Loading
```bash
# Check if theme package is properly installed
npm list @themeshare/ui-theme

# Verify import paths
# Ensure imports match exported names from index.ts
```

#### Theme Switching Not Working
```typescript
// Verify context provider is wrapping the app
// Check localStorage permissions
// Ensure useThemeMode hook is called inside provider
```

#### Build Errors with Local File Dependencies
```json
// Verify package.json has correct file path
{
  "dependencies": {
    "@themeshare/ui-theme": "file:../../packages/ui-theme"
  }
}
```

#### SSR Hydration Mismatch
```typescript
// Use suppressHydrationWarning for theme-dependent content
<div suppressHydrationWarning>
  {mode === 'dark' ? <DarkContent /> : <LightContent />}
</div>
```

### Performance Optimization
- Use `React.memo()` for theme-dependent components
- Implement lazy loading for theme variants
- Optimize CSS-in-JS bundle sizes

## 🤝 Contributing Guidelines

### Adding New Design Tokens
1. Update `packages/ui-theme/tokens.ts`
2. Add corresponding theme implementations
3. Update TypeScript interfaces
4. Add tests for new tokens
5. Update documentation

### Creating New Theme Components
1. Create component in `packages/ui-theme/components/`
2. Export from `packages/ui-theme/index.ts`
3. Add TypeScript definitions
4. Include accessibility features
5. Add usage examples
6. Write tests

### Code Review Checklist
- [ ] Accessibility compliance (WCAG 2.1 AA)
- [ ] TypeScript type safety
- [ ] Cross-browser compatibility
- [ ] Mobile responsiveness
- [ ] Theme consistency
- [ ] Performance impact assessment
- [ ] Documentation updates

### Release Process
1. Update version in `package.json`
2. Run full test suite
3. Build and verify all applications
4. Update CHANGELOG.md
5. Create release notes
6. Tag release in git