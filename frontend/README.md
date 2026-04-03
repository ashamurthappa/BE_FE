/\*\*

- README - Frontend Application Guide
  \*/

# Production-Ready Frontend Application

A comprehensive, scalable React 18 frontend built with TypeScript, featuring modern best practices and industry-standard tooling.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── config/             # Configuration files
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API and utility services
├── store/              # State management (Zustand)
├── styles/             # Global CSS
├── types/              # TypeScript type definitions
├── utils/              # Helper functions
└── __tests__/          # Test files
```

## 🚀 Quick Start

### Installation

\`\`\`bash
npm install
\`\`\`

### Development

\`\`\`bash
npm run dev
\`\`\`

The app will open at \`http://localhost:3000\`

### Build

\`\`\`bash
npm run build
\`\`\`

### Testing

\`\`\`bash
npm test # Run tests
npm run test:watch # Run tests in watch mode
npm run test:coverage # Generate coverage report
\`\`\`

## ✨ Key Features

### Architecture & Code Quality

- **Modular Structure**: Organized folder hierarchy for scalability
- **Type Safety**: Full TypeScript configuration with strict checks
- **Clean Code**: ESLint + Prettier setup
- **Error Handling**: Centralized error management with logging

### Backend Integration

- **API Client**: Axios-based with interceptors
- **Caching**: In-memory caching with TTL support
- **Logger Service**: Centralized logging with DB persistence
- **Error Reporting**: Automatic error tracking and reporting

### UI & UX

- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Theme switching (light/dark/system)
- **Accessible**: WCAG compliant components
- **Shimmer Loading**: Skeleton screens while loading
- **Daisy UI**: Pre-built component library
- **Tailwind CSS**: Utility-first CSS framework

### Performance

- **Code Splitting**: Lazy-loaded routes
- **Memoization**: React.memo, useMemo, useCallback
- **Pagination**: Built-in pagination support
- **Debouncing**: Search and form optimization
- **Image Optimization**: Lazy loading and responsive images

### State Management

- **Zustand**: Lightweight state management
- **Local Storage**: Persistent state management
- **Form Hooks**: useForm for form state

### Testing

- **Jest**: Test runner
- **React Testing Library**: Component testing
- **Unit Tests**: Example tests included

### Configuration

- **Environment Files**: .env files for different environments
- **Config Objects**: UI, validation, and environment configs
- **Dynamic Configuration**: Config-driven UI

## 📚 Environment Setup

### Available Environment Variables

\`\`\`env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_ENV=development
VITE_LOG_LEVEL=debug
VITE_ENABLE_CACHE=true
VITE_CACHE_DURATION_MINUTES=30
VITE_API_TIMEOUT_MS=30000
\`\`\`

### Environment Files

- \`.env\` - Development environment
- \`.env.production\` - Production environment
- \`.env.example\` - Template for environment variables

## 🔧 Configuration Files

### src/config/

- **environment.ts** - Environment variables setup
- **ui.config.ts** - UI configuration (breakpoints, pagination, themes)
- **validation.config.ts** - Validation rules and messages

## 🎨 Styling

### Theme System

The application supports three theme modes:

- **Light**: Traditional light theme
- **Dark**: Dark theme for reduced eye strain
- **System**: Follows system preferences

Switch themes using the ThemeSwitcher component.

### Tailwind CSS

- Configured with Daisy UI
- Dark mode support via class-based approach
- Custom color variables support

## 🔌 API Integration

### Making API Calls

\`\`\`typescript
import { apiClient } from '@/services/api.client';
import { profileService } from '@/services/profile.service';

// Get profiles with automatic caching
const profiles = await profileService.getProfiles(1, 10);

// Update profile (clears cache)
await profileService.updateProfile(userId, data);
\`\`\`

### API Response Format

\`\`\`typescript
interface ApiResponse<T> {
success: boolean;
data?: T;
message: string;
error?: string;
timestamp: string;
}
\`\`\`

## 🎣 Custom Hooks

### useApi

Handles API calls with loading, error, and data states.

\`\`\`typescript
const { data, loading, error, refetch } = useApi(
() => profileService.getProfiles(1, 10),
{ cache: true }
);
\`\`\`

### usePagination

Manages pagination state.

\`\`\`typescript
const { currentPage, pageSize, totalPages, goToPage, nextPage, prevPage } = usePagination(10, 100);
\`\`\`

### useDebounce

Debounces values or callbacks.

\`\`\`typescript
const debouncedSearchTerm = useDebounce(searchTerm, 500);
\`\`\`

### useForm

Form state management.

\`\`\`typescript
const { values, errors, setFieldValue, handleSubmit } = useForm(
{ email: '', name: '' },
async (values) => {
await submitForm(values);
}
);
\`\`\`

### useLocalStorage

Persist state to localStorage.

\`\`\`typescript
const [userPreferences, setUserPreferences] = useLocalStorage('preferences', {});
\`\`\`

### useResponsive

Detect responsive breakpoints.

\`\`\`typescript
const { isMobile, isTablet, isDesktop } = useResponsive();
\`\`\`

## 📦 Components

### ShimmerLoader

Shimmer/skeleton loading component.

\`\`\`typescript
<ShimmerLoader count={3} height={20} />
<ShimmerTable rows={5} columns={4} />
<ShimmerCard />
\`\`\`

### Input

Accessible input with validation.

\`\`\`typescript
<Input
label="Email"
validation="email"
error={errors.email}
onChange={(e) => setFieldValue('email', e.target.value)}
/>
\`\`\`

### Button

Versatile button component.

\`\`\`typescript
<Button
variant="primary"
size="lg"
isLoading={isLoading}
onClick={handleSubmit}

> Submit
> </Button>
> \`\`\`

### Pagination

Pagination controls.

\`\`\`typescript
<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={goToPage}
/>
\`\`\`

### Modal

Accessible modal dialog.

\`\`\`typescript
<Modal
isOpen={isOpen}
onClose={onClose}
title="Confirm Delete"
primaryAction={{ label: 'Delete', onClick: handleDelete }}
secondaryAction={{ label: 'Cancel', onClick: onClose }}

> Are you sure you want to delete this item?
> </Modal>
> \`\`\`

### ThemeSwitcher

Theme switching UI.

\`\`\`typescript
<ThemeSwitcher />
\`\`\`

## 🧪 Testing

### Running Tests

\`\`\`bash
npm test
\`\`\`

### Example Test

\`\`\`typescript
describe('Button Component', () => {
it('calls onClick handler when clicked', async () => {
const handleClick = jest.fn();
render(<Button onClick={handleClick}>Click me</Button>);

    await userEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);

});
});
\`\`\`

## 📊 Performance Optimizations

- **Code Splitting**: Lazy-loaded routes reduce initial bundle size
- **Memoization**: React.memo prevents unnecessary re-renders
- **Debouncing**: Search input uses debounce to reduce API calls
- **Caching**: API responses are cached to avoid redundant requests
- **Image Loading**: Built-in lazy loading for images
- **Pagination**: Large datasets are paginated for performance

## 🔐 Security

- **XSS Protection**: React sanitizes content by default
- **CSRF**: Include CSRF tokens in request headers
- **Environment Variables**: Sensitive data stored in .env files
- **Error Handling**: Errors are logged without exposing sensitive info

## 🚢 Deployment

### Build for Production

\`\`\`bash
npm run build
\`\`\`

The \`dist\` folder contains the production build.

### Environment Configuration

Update \`.env.production\` for production settings:

\`\`\`env
VITE_API_BASE_URL=https://api.production.com/api
VITE_APP_ENV=production
VITE_LOG_LEVEL=error
\`\`\`

## 📝 Best Practices

1. **Component Organization**: Group related components in folders
2. **Type Safety**: Always use TypeScript types
3. **Error Handling**: Use try-catch and error boundaries
4. **Access ibility**: Use semantic HTML and ARIA attributes
5. **Performance**: Memoize expensive operations
6. **Caching**: Leverage API caching to reduce server load
7. **Testing**: Write tests for critical flows
8. **Documentation**: Keep inline comments for complex logic

## 🤝 Contributing

1. Follow the existing code structure
2. Write tests for new features
3. Use TypeScript with strict mode
4. Follow ESLint and Prettier rules
5. Update documentation as needed

## 📖 Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Jest](https://jestjs.io)
- [React Testing Library](https://testing-library.com/react)

## 📄 License

MIT License - feel free to use this project as a template for your applications!
