# Development Guide

## Quick Start

1. **Run the setup script:**
   ```bash
   # On Windows
   setup.bat
   
   # On Linux/macOS
   chmod +x setup.sh
   ./setup.sh
   ```

2. **Start development:**
   ```bash
   npm run dev
   ```

3. **Open applications:**
   - Web App: http://localhost:3000
   - Admin Dashboard: http://localhost:3001

## Development Workflow

### Adding New Features

1. **For Web App features:**
   - Navigate to `apps/web/src/app/`
   - Create new pages using Next.js App Router structure
   - Add components and styles as needed

2. **For Admin features:**
   - Navigate to `apps/admin/src/app/`
   - Create admin-specific pages and components
   - Follow the dashboard pattern established

### Code Structure

```
apps/web/src/app/
├── layout.tsx          # Root layout
├── page.tsx            # Home page
├── about/
│   └── page.tsx        # About page
└── globals.css         # Global styles

apps/admin/src/app/
├── layout.tsx          # Admin layout with navigation
├── page.tsx            # Dashboard home
├── users/
│   └── page.tsx        # User management
└── globals.css         # Admin-specific styles
```

### Adding Routes

Next.js 14 uses the App Router by default. To add new routes:

1. **Create a folder** with the route name
2. **Add a `page.tsx`** file inside the folder
3. **Export a default React component**

Example:
```typescript
// apps/web/src/app/themes/page.tsx
export default function ThemesPage() {
  return (
    <main>
      <h1>Themes</h1>
      <p>Browse all themes here</p>
    </main>
  )
}
```

### Styling Guidelines

- **No Tailwind CSS** - Use regular CSS and inline styles
- **CSS Modules** can be used for component-specific styles
- **Global styles** go in `globals.css`
- **Consistent color scheme** across both applications

## Deployment

### Building for Production

```bash
# Build all applications
npm run build

# Build specific application
npm run build:web
npm run build:admin
```

### Running Production Build

```bash
# Start all applications
npm run start

# Start specific application
npm run start:web
npm run start:admin
```

## Monorepo Benefits

1. **Shared Dependencies**: Common packages are installed once
2. **Consistent Tooling**: Same TypeScript, ESLint configuration
3. **Code Sharing**: Easy to share types and utilities between apps
4. **Unified Scripts**: Run commands across all applications
5. **Single Repository**: Easier to manage and deploy

## Future Enhancements

### Shared Package Creation

To create shared packages (components, utilities, types):

1. Create folder in `packages/` directory
2. Add `package.json` with package name
3. Export components/utilities
4. Import in applications using the package name

Example:
```
packages/
├── shared-components/
│   ├── package.json
│   ├── Button.tsx
│   └── index.ts
└── shared-types/
    ├── package.json
    ├── User.ts
    └── index.ts
```

### Docker Support

Add Docker configuration for containerized deployment:

```dockerfile
# Dockerfile.web
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY apps/web ./apps/web
COPY packages ./packages
RUN npm run build:web
EXPOSE 3000
CMD ["npm", "run", "start:web"]
```

## Troubleshooting

### Port Already in Use

If you encounter "address already in use" errors:

1. **Kill processes on ports:**
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Linux/macOS
   lsof -ti:3000 | xargs kill -9
   ```

2. **Or use different ports:**
   - Modify the `dev` scripts in `package.json`
   - Update port numbers in the scripts

### TypeScript Errors

- Ensure all `next-env.d.ts` files are present
- Run `npm run type-check` to validate TypeScript
- Check that React and Next.js types are properly installed

### Build Issues

- Clear `.next` directories: `rm -rf apps/*/\.next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check for missing dependencies in individual app `package.json` files

## Best Practices

1. **Keep apps independent** - minimal coupling between web and admin
2. **Use TypeScript** for type safety
3. **Follow Next.js conventions** for file organization
4. **Test in both development and production modes**
5. **Use semantic versioning** for releases
6. **Document new features** and API changes
7. **Use consistent code formatting** across all apps