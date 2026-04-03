/\*\*

- QUICK START GUIDE
- Get up and running in minutes
  \*/

# 🚀 Quick Start Guide

## Installation & Setup (2 minutes)

```bash
# Navigate to frontend directory
cd frontend-new

# Install dependencies
npm install

# Start development server
npm run dev
```

Your app is now running at `http://localhost:3000`

## Project Overview

### Folder Structure at a Glance

- **src/components/** - Ready-to-use UI components
- **src/pages/** - Application pages (Home, Profiles, etc.)
- **src/services/** - API calls & business logic
- **src/hooks/** - Custom React hooks
- **src/store/** - State management (Theme)
- **src/config/** - Configuration files
- **src/utils/** - Helper functions
- **src/types/** - TypeScript definitions

### What's Included

#### 🧩 11 UI Components

- Button, Input, Modal, Pagination
- ShimmerLoader (3 variants)
- ResponsiveImage, Layout
- ErrorBoundary, ThemeSwitcher
- ThemeProvider

#### 🎣 6 Custom Hooks

- useApi (data fetching)
- usePagination (pagination state)
- useDebounce (debouncing)
- useForm (form management)
- useLocalStorage (persistent state)
- useResponsive (mobile detection)

#### ⚙️ 5 Core Services

- apiClient (HTTP requests with caching)
- cacheService (response caching)
- logger (centralized logging)
- errorHandler (error management)
- profileService (example API service)

#### 📄 4 Example Pages

- Home (landing page)
- Profile (list with search)
- ProfileDetail (single item)
- NotFound (404)

## Common Tasks

### 1. Make an API Call

```typescript
import { useApi } from '@/hooks/useApi';
import { profileService } from '@/services/profile.service';

function MyComponent() {
  const { data, loading, error } = useApi(
    () => profileService.getProfiles(1, 10)
  );

  if (loading) return <ShimmerTable />;
  if (error) return <p>Error: {error.message}</p>;
  return <div>{data && data.items.length} profiles</div>;
}
```

### 2. Add a Form

```typescript
import { useForm } from '@/hooks/useForm';
import { Input, Button } from '@/components';

function MyForm() {
  const { values, errors, setFieldValue, handleSubmit } = useForm(
    { email: '', name: '' },
    async (values) => console.log(values)
  );

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        validation="email"
        value={values.email}
        error={errors.email}
        onChange={(e) => setFieldValue('email', e.target.value)}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

### 3. Create a New Page

```typescript
// src/pages/MyPage.tsx
import React from 'react';

const MyPage: React.FC = () => {
  return (
    <div>
      <h1>My Page</h1>
      {/* Your content */}
    </div>
  );
};

export default MyPage;
```

Then add to routing in `src/Router.tsx`:

```typescript
import MyPage from '@/pages/MyPage';

// In routes...
<Route path="/my-page" element={<MyPage />} />
```

### 4. Add Theme Support

Components automatically support themes. Access theme in styles:

```typescript
// Automatically dark mode compatible
<div className="bg-white dark:bg-gray-800 text-black dark:text-white">
  Content with dark mode support
</div>
```

### 5. Search with Debouncing

```typescript
import { useDebounce } from "@/hooks/useDebounce";

function SearchProfiles() {
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebounce(search, 500);

  // Use debouncedSearch for API calls
}
```

### 6. Handle Errors

```typescript
import { errorHandler } from "@/services/error.handler";

try {
  // Your code
} catch (error) {
  const errorReport = await errorHandler.handleError(error, "Context");
  // Error is logged and reported if critical
}
```

### 7. Use Pagination

```typescript
import { usePagination } from '@/hooks/usePagination';
import { Pagination } from '@/components/Pagination';

function ItemsList() {
  const { currentPage, totalPages, goToPage } = usePagination(10, 100);

  return (
    <>
      <table>{/* items */}</table>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
      />
    </>
  );
}
```

### 8. Save to localStorage

```typescript
import { useLocalStorage } from '@/hooks/useLocalStorage';

function UserPreferences() {
  const [prefs, setPrefs] = useLocalStorage('userPrefs', {});

  return <button onClick={() => setPrefs({ theme: 'dark' })}>Save</button>;
}
```

### 9. Detect Device Size

```typescript
import { useResponsive } from '@/hooks/useResponsive';

function ResponsiveComponent() {
  const { isMobile, isTablet, isDesktop } = useResponsive();

  if (isMobile) return <div>Mobile layout</div>;
  if (isTablet) return <div>Tablet layout</div>;
  return <div>Desktop layout</div>;
}
```

### 10. Run Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## Environment Variables

Edit `.env` file:

```env
# API
VITE_API_BASE_URL=http://localhost:5000/api

# App
VITE_APP_ENV=development
VITE_LOG_LEVEL=debug

# Cache
VITE_ENABLE_CACHE=true
VITE_CACHE_DURATION_MINUTES=30

# Timeout
VITE_API_TIMEOUT_MS=30000
```

For production, use `.env.production`

## Available Commands

```bash
npm run dev           # Start dev server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Check code quality
npm test              # Run tests
npm run test:watch   # Tests in watch mode
npm run test:coverage # Coverage report
```

## Performance Tips

1. **Use useMemo** for expensive calculations

   ```typescript
   const filtered = useMemo(() => items.filter(...), [items]);
   ```

2. **Wrap components with React.memo**

   ```typescript
   export const MyComponent = React.memo(() => <div>...</div>);
   ```

3. **Use useCallback** for event handlers

   ```typescript
   const handleClick = useCallback(() => {...}, []);
   ```

4. **Enable caching** for API calls

   ```typescript
   useApi(apiCall, { cache: true });
   ```

5. **Lazy load pages**
   ```typescript
   const Page = lazy(() => import("@/pages/Page"));
   ```

## Debugging

### Check Logs

```typescript
import { logger } from "@/services/logger.service";

logger.debug("Message", data);
logger.info("Message", data);
logger.warn("Message", data);
logger.error("Message", data);
```

### View Cache Stats

```typescript
import { cacheService } from "@/services/cache.service";

console.log(cacheService.getStats());
```

### Check Theme State

```typescript
import { useThemeStore } from "@/store/theme.store";

const { theme, getResolvedTheme } = useThemeStore();
```

## Styling

### Using Tailwind Classes

```typescript
<div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
  Content
</div>
```

### Button Variants

- `variant="primary"` - Blue button
- `variant="secondary"` - Gray button
- `variant="danger"` - Red button
- `variant="ghost"` - Transparent button

### Button Sizes

- `size="sm"` - Small
- `size="md"` - Medium (default)
- `size="lg"` - Large

## Component Props Quick Reference

### Input

```typescript
<Input
  label="Label"
  type="text|email|password"
  validation="email|password|phone"
  error="Error message"
  hint="Helper text"
  required
/>
```

### Button

```typescript
<Button
  variant="primary|secondary|danger|ghost"
  size="sm|md|lg"
  isLoading
  disabled
  icon={<Icon />}
  onClick={handler}
>
  Label
</Button>
```

### Modal

```typescript
<Modal
  isOpen={true}
  onClose={handler}
  title="Title"
  primaryAction={{ label: 'OK', onClick: handler }}
  secondaryAction={{ label: 'Cancel', onClick: handler }}
>
  Content
</Modal>
```

## File Naming Conventions

- Components: PascalCase (Button.tsx)
- Pages: PascalCase (HomePage.tsx)
- Hooks: camelCase with 'use' prefix (useApi.ts)
- Services: camelCase with 'service' suffix (apiClient.ts)
- Types: PascalCase with '.types' suffix (api.types.ts)
- Tests: Match source file with '.test' suffix (Button.test.tsx)

## Troubleshooting

### Port 3000 already in use

```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- --port 3001
```

### Build errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Test failures

```bash
# Clear Jest cache
npm test -- --clearCache
npm test
```

## Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Start dev server (`npm run dev`)
3. ✅ Explore pages (navigate in browser)
4. ✅ Update API endpoint in `.env`
5. ✅ Create new pages in `src/pages/`
6. ✅ Add components in `src/components/`
7. ✅ Write tests in `src/__tests__/`
8. ✅ Build for production (`npm run build`)

## Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [TypeScript](https://www.typescriptlang.org)
- [Jest](https://jestjs.io)

Happy coding! 🎉
