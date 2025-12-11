# Project Structure

Complete directory tree of the Community Forum MVP frontend application.

## Root Directory

```
frontend-mvp/
├── .git/                   # Git version control
├── node_modules/           # Dependencies (auto-generated)
├── dist/                   # Production build output (auto-generated)
├── src/                    # Source code (see details below)
├── .env.example            # Environment variable template
├── .gitignore              # Git ignore configuration
├── API.md                  # API documentation
├── CHANGELOG.md            # Version history
├── CONTRIBUTING.md         # Contribution guidelines
├── FEATURES.md             # Feature summary
├── LICENSE                 # MIT License
├── PROJECT_STRUCTURE.md    # This file
├── QUICKSTART.md           # Quick start guide
├── README.md               # Main documentation
├── SCREENSHOTS.md          # UI/UX documentation
├── check-project.sh        # Health check script
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry point
├── package.json            # npm package configuration
├── package-lock.json       # npm lock file
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build configuration
```

## Source Directory (`src/`)

```
src/
├── api/                        # API client and endpoints
│   ├── admin.ts                # Admin API endpoints
│   ├── auth.ts                 # Authentication endpoints
│   ├── client.ts               # Axios instance with interceptors
│   ├── posts.ts                # Post and comment endpoints
│   └── reports.ts              # Report management endpoints
│
├── components/                 # Reusable React components
│   ├── __tests__/              # Component tests
│   │   ├── CommentForm.test.tsx
│   │   ├── LikeButton.test.tsx
│   │   ├── ProtectedRoute.test.tsx
│   │   └── ReportModal.test.tsx
│   ├── AuthProvider.tsx        # Authentication context provider
│   ├── Comment.tsx             # Comment display component
│   ├── CommentForm.tsx         # Comment creation form
│   ├── Layout.tsx              # Main layout component
│   ├── LikeButton.tsx          # Like/unlike button
│   ├── ProtectedRoute.tsx      # Route guard component
│   └── ReportModal.tsx         # Content reporting modal
│
├── hooks/                      # Custom React hooks
│   └── useAuth.ts              # Authentication hook
│
├── pages/                      # Page components (routes)
│   ├── AdminDashboard.tsx      # Admin moderation panel
│   ├── Login.tsx               # Login page
│   ├── PostDetail.tsx          # Single post view
│   └── Posts.tsx               # Post listing page
│
├── styles/                     # CSS stylesheets
│   ├── AdminDashboard.css      # Admin dashboard styles
│   ├── Comment.css             # Comment component styles
│   ├── CommentForm.css         # Comment form styles
│   ├── Layout.css              # Layout component styles
│   ├── LikeButton.css          # Like button styles
│   ├── Login.css               # Login page styles
│   ├── PostDetail.css          # Post detail page styles
│   ├── Posts.css               # Post listing styles
│   ├── ReportModal.css         # Report modal styles
│   └── global.css              # Global styles and variables
│
├── test/                       # Test configuration
│   └── setup.ts                # Vitest setup file
│
├── types/                      # TypeScript type definitions
│   └── index.ts                # All type definitions
│
├── utils/                      # Utility functions
│   └── formatDate.ts           # Date formatting utilities
│
├── App.tsx                     # Root application component
├── main.tsx                    # Application entry point
└── vite-env.d.ts              # Vite environment types
```

## File Count Summary

- **Total TypeScript/TSX files:** 27
- **Total Test files:** 4
- **Total CSS files:** 10
- **Total Documentation files:** 8
- **Total Configuration files:** 5

## Directory Purposes

### `/src/api`
Contains all API-related code including the Axios client configuration and endpoint-specific modules. Each module exports functions that return promises for API calls.

### `/src/components`
Reusable UI components that can be used across different pages. Includes both presentational and container components. Tests are co-located in `__tests__/` directory.

### `/src/pages`
Page-level components that represent entire routes/screens. Each page corresponds to a route in the application.

### `/src/hooks`
Custom React hooks that encapsulate reusable stateful logic. Currently contains authentication hook.

### `/src/types`
TypeScript type definitions and interfaces used throughout the application. Centralized type management.

### `/src/utils`
Pure utility functions that don't depend on React or application state. Helper functions for common operations.

### `/src/styles`
CSS files for styling components and pages. Uses CSS variables for consistent theming.

### `/src/test`
Test configuration and setup files. Contains global test utilities and configuration.

## Key Files Explained

### Configuration Files

- **`package.json`** - npm package configuration with scripts and dependencies
- **`tsconfig.json`** - TypeScript compiler configuration
- **`vite.config.ts`** - Vite build tool and test configuration
- **`eslint.config.js`** - ESLint linting rules
- **`.env.example`** - Environment variable template

### Entry Points

- **`index.html`** - HTML entry point that loads the React app
- **`src/main.tsx`** - JavaScript entry point that renders the root component
- **`src/App.tsx`** - Root React component with routing setup

### Documentation

- **`README.md`** - Main project documentation
- **`QUICKSTART.md`** - Quick setup guide
- **`API.md`** - Backend API documentation
- **`CONTRIBUTING.md`** - Contribution guidelines
- **`SCREENSHOTS.md`** - UI/UX documentation
- **`FEATURES.md`** - Feature summary
- **`CHANGELOG.md`** - Version history
- **`PROJECT_STRUCTURE.md`** - This file

### Scripts

- **`check-project.sh`** - Health check script to verify project setup

## Import Path Examples

```typescript
// Components
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

// Pages
import { Posts } from './pages/Posts';
import { PostDetail } from './pages/PostDetail';

// API
import { postsApi } from './api/posts';
import { authApi } from './api/auth';

// Hooks
import { useAuth } from './hooks/useAuth';

// Types
import { Post, Comment, User } from './types';

// Utils
import { formatDate } from './utils/formatDate';

// Styles
import './styles/global.css';
```

## Build Output (`dist/`)

After running `npm run build`, the `dist/` directory contains:

```
dist/
├── index.html              # Optimized HTML
└── assets/
    ├── index-[hash].css    # Bundled and minified CSS
    └── index-[hash].js     # Bundled and minified JavaScript
```

## Node Modules

The `node_modules/` directory contains ~300 packages including:

### Key Dependencies
- react, react-dom (UI framework)
- react-router-dom (routing)
- @tanstack/react-query (data fetching)
- axios (HTTP client)

### Development Tools
- vite (build tool)
- vitest (testing)
- typescript (type checking)
- eslint (linting)
- @testing-library/react (testing utilities)

## Naming Conventions

### Files
- **Components**: PascalCase (e.g., `Layout.tsx`, `ReportModal.tsx`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Pages**: PascalCase (e.g., `PostDetail.tsx`)
- **Tests**: Component name + `.test.tsx` (e.g., `LikeButton.test.tsx`)
- **Styles**: Component/page name + `.css` (e.g., `Layout.css`)

### Directories
- lowercase with hyphens if needed (though we use single words)

## Git Ignore

The `.gitignore` file excludes:
- `node_modules/`
- `dist/`
- `.env` files
- Editor-specific files
- Build artifacts
- Test coverage reports

## Environment Files

- **`.env.example`** - Template (committed to git)
- **`.env`** - Local configuration (gitignored)
- **`.env.local`** - Local overrides (gitignored)
- **`.env.production`** - Production config (gitignored)

## Size Information

### Source Code
- TypeScript/TSX: ~2,500 lines
- CSS: ~1,500 lines
- Tests: ~500 lines

### Build Output
- HTML: ~0.5 KB (gzipped: ~0.3 KB)
- CSS: ~14 KB (gzipped: ~3 KB)
- JS: ~265 KB (gzipped: ~86 KB)

### Dependencies
- node_modules: ~150 MB
- Package size: ~1 KB (package.json)

## File Organization Principles

1. **Co-location**: Tests live next to the code they test
2. **Separation of Concerns**: API, components, pages, etc. are separate
3. **Feature-based**: Could be reorganized by feature in the future
4. **Type Safety**: All TypeScript with strict mode
5. **Modularity**: Small, focused files
6. **Documentation**: Each major directory has clear purpose

## Extending the Structure

### Adding a New Feature

1. **Component**: Add to `src/components/`
2. **Page**: Add to `src/pages/`
3. **API**: Add endpoint to appropriate `src/api/` module
4. **Types**: Add types to `src/types/index.ts`
5. **Styles**: Add CSS file to `src/styles/`
6. **Tests**: Add tests in `__tests__/` directory

### Adding a New Route

1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/Layout.tsx`
4. Add styles in `src/styles/`

---

This structure is designed to be:
- **Scalable**: Easy to add new features
- **Maintainable**: Clear organization
- **Testable**: Tests co-located with code
- **Type-safe**: Full TypeScript support
- **Documented**: Clear purpose for each part
