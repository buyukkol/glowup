# Quick Start Guide

Get the Community Forum MVP up and running in less than 5 minutes!

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- A code editor (VS Code recommended)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd frontend-mvp
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages (~300 packages, takes about 30-60 seconds).

### 3. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` if you need to change the API URL:
```env
VITE_API_URL=http://localhost:3000/api
```

### 4. Start Development Server

```bash
npm run dev
```

The application will start at **http://localhost:5173**

## Testing the Application

### Using Demo Credentials

The login page displays demo credentials you can use:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User:**
- Email: `user@example.com`
- Password: `user123`

### Exploring Features

1. **Browse Posts**
   - Visit the home page to see all posts
   - Click category filters to filter by category
   - Click any post title to view details

2. **View Post Details**
   - See full post content
   - View threaded comments
   - Like posts and comments (when logged in)

3. **Create Comments**
   - Log in with demo credentials
   - Go to any post detail page
   - Write a comment in the form
   - Click "Post Comment"

4. **Reply to Comments**
   - Click "Reply" on any comment
   - Write your reply in the modal
   - Click "Reply" to submit

5. **Report Content**
   - Click "Report" on any post or comment
   - Select a reason
   - Add optional details
   - Submit the report

6. **Admin Dashboard** (admin only)
   - Log in with admin credentials
   - Click "Admin" in the navigation
   - View platform metrics
   - Manage content reports
   - Take moderation actions

## Available Commands

```bash
# Development
npm run dev              # Start dev server

# Building
npm run build           # Build for production
npm run preview         # Preview production build

# Testing
npm test                # Run tests once
npm test -- --watch     # Run tests in watch mode
npm run test:ui         # Run tests with UI

# Code Quality
npm run lint            # Lint code
npm run type-check      # Check TypeScript types
```

## Project Structure

```
frontend-mvp/
├── src/
│   ├── api/              # API clients
│   ├── components/       # React components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom hooks
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   ├── styles/           # CSS files
│   └── test/             # Test setup
├── public/               # Static assets
├── dist/                 # Build output
└── ...config files
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Find and kill the process
lsof -ti:5173 | xargs kill -9
```

Or specify a different port:
```bash
npm run dev -- --port 3001
```

### Module Not Found Errors

Clear cache and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Tests Failing

Clear test cache:

```bash
npm test -- --clearCache
```

### TypeScript Errors

Check TypeScript configuration:

```bash
npm run type-check
```

### Build Errors

Try cleaning the build directory:

```bash
rm -rf dist
npm run build
```

## Next Steps

Now that you have the application running:

1. **Read the Documentation**
   - [README.md](./README.md) - Full documentation
   - [API.md](./API.md) - API documentation
   - [SCREENSHOTS.md](./SCREENSHOTS.md) - UI/UX documentation

2. **Explore the Code**
   - Start with `src/App.tsx` to understand routing
   - Look at `src/pages/` for page components
   - Check `src/components/` for reusable components

3. **Make Changes**
   - Try modifying styles in `src/styles/`
   - Add new components
   - Extend existing features

4. **Run Tests**
   - See how tests work in `src/components/__tests__/`
   - Write new tests for your changes

5. **Contribute**
   - Read [CONTRIBUTING.md](./CONTRIBUTING.md)
   - Create a branch and make improvements
   - Submit a pull request

## Development Tips

### Hot Module Replacement (HMR)

Vite provides instant HMR - your changes appear immediately without full page reload.

### Browser DevTools

Use React DevTools extension:
- Chrome: [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- Firefox: [React DevTools](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### VS Code Extensions

Recommended for better DX:
- ESLint
- TypeScript and JavaScript Language Features
- ES7+ React/Redux/React-Native snippets

### Keyboard Shortcuts

In the app:
- `Tab` - Navigate between interactive elements
- `Enter` - Submit forms
- `Esc` - Close modals

## Getting Help

If you encounter issues:

1. Check the [README.md](./README.md) for detailed information
2. Look at [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines
3. Search existing GitHub issues
4. Open a new issue with details

## What's Next?

The application is currently a frontend-only MVP. To make it fully functional:

1. **Backend API**: Implement the backend API as documented in [API.md](./API.md)
2. **Database**: Set up a database to store posts, comments, users, etc.
3. **Authentication**: Implement JWT-based authentication
4. **Deployment**: Deploy to a hosting service (Vercel, Netlify, etc.)

See the [Future Roadmap](./README.md#future-enhancements) in README.md for planned features.

## Success Checklist

- [x] Node.js installed
- [x] Repository cloned
- [x] Dependencies installed
- [x] Environment configured
- [x] Dev server running
- [x] Application accessible at localhost:5173
- [ ] Logged in with demo credentials
- [ ] Explored all features
- [ ] Read the documentation
- [ ] Ready to develop!

---

**Congratulations!** You're now ready to explore and develop the Community Forum MVP! 🎉

For more information, see the full [README.md](./README.md).
