# ThemeShare Monorepo

A comprehensive monorepo architecture demonstrating UI/UX theme sharing across multiple Next.js applications with centralized design system management.

## 📋 Table of Contents

1. [🏗️ Architecture Overview](#️-architecture-overview)
2. [🚀 Quick Start](#-quick-start)
3. [📦 Applications & Packages](#-applications--packages)
4. [🛠️ Development Workflow](#️-development-workflow)
5. [🏗️ Building & Deployment](#️-building--deployment)
6. [🎨 Theme System](#-theme-system)
7. [📁 Project Structure](#-project-structure)
8. [🔧 Configuration](#-configuration)
9. [🧪 Testing](#-testing)
10. [📖 Documentation](#-documentation)
11. [🤝 Contributing](#-contributing)
12. [🐛 Troubleshooting](#-troubleshooting)

## 🏗️ Architecture Overview

This monorepo demonstrates modern frontend architecture patterns with:

### Core Components
- **Web App** (`/apps/web`) - Main public-facing application (Port: 3000)
- **Admin Dashboard** (`/apps/admin`) - Administrative interface (Port: 3001)
- **Shared UI Theme Package** (`/packages/ui-theme`) - Centralized design system

### Key Features
- 🎨 **Unified Theme System** - Shared design tokens and components
- 🌗 **Light/Dark Mode** - Independent theme switching per application
- 📱 **Responsive Design** - Mobile-first responsive components
- ♿ **Accessibility** - WCAG 2.1 AA compliance built-in
- 🚀 **Performance** - Optimized builds and lazy loading
- 🔧 **TypeScript** - Full type safety across the monorepo

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0.0 or higher
- npm 8.0.0 or higher

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd themeshareApp-in-confluence-doc
   npm install
   ```

2. **Start development servers:**
   ```bash
   # All applications
   npm run dev
   
   # Individual applications
   npm run dev:web      # Web app (localhost:3000)
   npm run dev:admin    # Admin app (localhost:3001)
   ```

3. **Visit applications:**
   - **Web App**: http://localhost:3000
   - **Admin Dashboard**: http://localhost:3001

## 📦 Applications & Packages

### Applications

#### Web App (`/apps/web`)
- **Purpose**: Public-facing application showcasing the theme system
- **Port**: 3000
- **Features**: Theme demonstration, responsive design, accessibility features

#### Admin Dashboard (`/apps/admin`)
- **Purpose**: Administrative interface with consistent theming
- **Port**: 3001
- **Features**: User management, system controls, theme consistency

### Packages

#### UI Theme Package (`/packages/ui-theme`)
- **Purpose**: Centralized design system and theme management
- **Exports**: 
  - `lightTheme`, `darkTheme` - Material-UI theme objects
  - `ThemeRegistry` - Theme provider component
  - `ThemeDemo` - Interactive theme demonstration
  - Design tokens, typography, and color systems

## 🛠️ Development Workflow

### Available Scripts

```bash
# Development
npm run dev              # Start all applications
npm run dev:web          # Start web app only
npm run dev:admin        # Start admin app only

# Building
npm run build            # Build all applications
npm run build:web        # Build web app only
npm run build:admin      # Build admin app only

# Production
npm run start            # Start all applications in production
npm run start:web        # Start web app in production
npm run start:admin      # Start admin app in production

# Code Quality
npm run lint             # Lint all applications
npm run type-check       # TypeScript type checking
```

### Development Features
- **Hot Reload** - Instant updates during development
- **TypeScript** - Full type safety and IntelliSense
- **ESLint** - Code quality and consistency
- **Monorepo Workspaces** - Efficient dependency management

## 🏗️ Building & Deployment

### Building for Production
```bash
# Build all applications
npm run build

# Build specific applications
npm run build:web
npm run build:admin
```

### Production Deployment
```bash
# Start production servers
npm run start

# Individual production servers
npm run start:web    # Port 3000
npm run start:admin  # Port 3001
```

### Deployment Considerations
- **Vercel**: Deploy entire monorepo with proper build commands
- **Docker**: Use multi-stage builds for optimized containers
- **CI/CD**: Run tests and builds for all affected applications
- **Environment Variables**: Configure per-environment settings

## 🎨 Theme System

The theme system is built on these core principles:

### Design Tokens
```typescript
// Centralized color system
export const colors = {
  primary: "#1976d2",
  secondary: "#9c27b0",
  error: "#d32f2f",
  // ... more tokens
};
```

### Theme Usage
```typescript
// In any application
import { lightTheme, darkTheme, ThemeRegistry } from '@themeshare/ui-theme';

// App-specific theme providers handle mode switching
<WebThemeProvider>
  <App />
</WebThemeProvider>
```

### Independent Theme Switching
- Each application manages its own theme state
- Theme preferences persist in localStorage per app
- No shared state between applications

## 📁 Project Structure

```
themeshareApp-in-confluence-doc/
├── apps/
│   ├── web/                     # Web application (Port 3000)
│   │   ├── src/
│   │   │   ├── app/            # Next.js App Router
│   │   │   │   ├── layout.tsx  # Root layout with theme
│   │   │   │   ├── page.tsx    # Home page with theme demo
│   │   │   │   └── about/      # About page
│   │   │   └── components/     # App-specific components
│   │   │       └── ThemeProvider.tsx
│   │   ├── next.config.js      # Next.js configuration
│   │   └── package.json        # App dependencies
│   │
│   └── admin/                   # Admin application (Port 3001)
│       ├── src/
│       │   ├── app/            # Next.js App Router
│       │   │   ├── layout.tsx  # Admin layout with navigation
│       │   │   ├── page.tsx    # Dashboard with theme demo
│       │   │   └── users/      # User management page
│       │   └── components/     # Admin-specific components
│       │       └── ThemeProvider.tsx
│       ├── next.config.js      # Next.js configuration
│       └── package.json        # App dependencies
│
├── packages/
│   └── ui-theme/               # Shared theme package
│       ├── index.ts            # Main exports
│       ├── theme.ts            # Material-UI themes
│       ├── tokens.ts           # Design tokens
│       ├── ThemeRegistry.tsx   # Theme provider component
│       ├── ThemeDemo.tsx       # Demo component
│       ├── theme.css          # CSS custom properties
│       └── package.json        # Package configuration
│
├── README.md                   # This file
├── THEME_SHARING.md           # Detailed theme documentation
├── DEVELOPMENT.md             # Development guidelines
├── package.json               # Root package configuration
├── setup.sh                   # Unix setup script
└── setup.bat                  # Windows setup script
```

## 🔧 Configuration

### Environment Variables
```bash
# .env.local (for each app)
NEXT_PUBLIC_APP_NAME="ThemeShare Web"
NEXT_PUBLIC_THEME_MODE="light"
```

### Next.js Configuration
```javascript
// next.config.js
module.exports = {
  transpilePackages: ['@themeshare/ui-theme'],
  experimental: {
    esmExternals: 'loose',
  },
};
```

### TypeScript Configuration
- Shared types across monorepo
- Strict type checking enabled
- Path mapping for clean imports

## 🧪 Testing

### Test Commands
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Visual regression testing (if configured)
npm run test:visual

# Accessibility testing (if configured)
npm run test:a11y
```

### Testing Strategy
- **Unit Tests**: Component testing with Jest
- **Integration Tests**: Theme switching functionality
- **Visual Tests**: Screenshot comparison across themes
- **Accessibility Tests**: WCAG compliance verification

## 📖 Documentation

### Available Documentation
- **[THEME_SHARING.md](./THEME_SHARING.md)** - Comprehensive theme system guide
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Development setup and guidelines
- **[BUILD_FIXES.md](./BUILD_FIXES.md)** - Common build issue solutions

### API Documentation
- TypeScript interfaces provide inline documentation
- Component props are fully typed
- Theme tokens are documented with usage examples

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make changes following coding standards
4. Test across both applications
5. Submit pull request

### Coding Standards
- TypeScript for type safety
- ESLint configuration for code quality
- Consistent naming conventions
- Accessibility best practices

### Pull Request Process
1. Ensure all tests pass
2. Update documentation if needed
3. Test theme functionality in both apps
4. Review checklist for accessibility compliance

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill processes on ports 3000/3001
npx kill-port 3000
npx kill-port 3001
```

#### Theme Not Loading
```bash
# Verify theme package installation
npm list @themeshare/ui-theme

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Build Failures
```bash
# Check TypeScript errors
npm run type-check

# Verify all dependencies
npm run build 2>&1 | grep -i error
```

#### Theme Switching Issues
- Verify localStorage is enabled in browser
- Check browser console for JavaScript errors
- Ensure theme providers are properly wrapped

### Getting Help
- Check the [DEVELOPMENT.md](./DEVELOPMENT.md) guide
- Review [THEME_SHARING.md](./THEME_SHARING.md) for theme-specific issues
- Open an issue with detailed error information

---

## 🎯 Next Steps

1. **Explore the Applications**: Visit both apps and test theme switching
2. **Review Documentation**: Read the comprehensive theme guide
3. **Customize Themes**: Add your own colors and design tokens
4. **Scale the System**: Add new applications using the same theme package

For detailed theme system documentation, see [THEME_SHARING.md](./THEME_SHARING.md).
│   │   ├── package.json
│   │   ├── next.config.js
│   │   └── tsconfig.json
│   └── admin/              # Admin dashboard
│       ├── src/
│       │   └── app/        # Next.js App Router
│       ├── package.json
│       ├── next.config.js
│       └── tsconfig.json
├── packages/               # Shared packages (future)
├── package.json           # Root workspace configuration
└── README.md
```

## Applications

### Web App (`@themeshare/web`)
- **URL**: http://localhost:3000
- **Purpose**: Public-facing application for browsing and sharing themes
- **Features**: Theme discovery, user profiles, community features

### Admin Dashboard (`@themeshare/admin`)
- **URL**: http://localhost:3001
- **Purpose**: Administrative interface for platform management
- **Features**: User management, theme moderation, analytics

## Workspace Commands

The monorepo uses npm workspaces for dependency management:

```bash
# Install dependency to specific app
npm install <package> --workspace=@themeshare/web
npm install <package> --workspace=@themeshare/admin

# Run scripts in specific workspace
npm run <script> --workspace=@themeshare/web
npm run <script> --workspace=@themeshare/admin

# Run scripts in all workspaces
npm run <script> --workspaces
```

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: CSS (no Tailwind as requested)
- **Package Manager**: npm workspaces
- **Development**: Concurrent execution with concurrently

## Future Enhancements

- Shared component library in `/packages`
- Shared utilities and types
- E2E testing setup
- CI/CD pipeline configuration
- Docker containerization

## Contributing

1. Create a feature branch
2. Make changes in the appropriate app or package
3. Test changes locally
4. Submit a pull request

## License

Private - All rights reserved