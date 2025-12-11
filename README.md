# Community Forum MVP - Frontend

A modern, feature-rich community forum application built with React, TypeScript, and Vite.

## Features

### Core Functionality

#### Post Detail with Threaded Comments
- View posts with full details including title, content, author, and metadata
- Threaded comment system supporting up to 3 levels of nesting
- Collapsible comment threads for better navigation
- Real-time comment count updates

#### Like System
- Like/unlike posts and comments
- Real-time like count updates
- Visual feedback for liked items
- Optimistic UI updates

#### Content Reporting
- User-facing report modal for flagging inappropriate content
- Multiple report reasons: spam, harassment, inappropriate content, misinformation, other
- Optional detailed explanation field
- Success feedback after submission

#### Admin Dashboard
- Protected admin-only route with role checking
- Real-time platform metrics:
  - Active users count
  - Posts created today
  - Pending reports count
  - Total posts and comments
- Report management with filtering (pending, dismissed, resolved, all)
- Admin actions:
  - **Dismiss**: Mark report as reviewed with no action
  - **Remove**: Delete the reported content
  - **Ban User**: Ban the content author
- Detailed report view with content preview and reporter information

#### Category Filtering
- Browse posts by category (General, Technology, Gaming, News, Discussion)
- Quick filter buttons with active state indication
- Real-time post list updates

### Authentication & Authorization

- JWT-based authentication
- Protected routes requiring login
- Admin-only routes with role checking
- Persistent login state with token refresh
- Demo credentials provided for testing

### UI/UX Features

- Responsive design for mobile, tablet, and desktop
- Clean, modern interface with consistent styling
- Loading states and error handling
- Toast notifications for user actions
- Accessible components with ARIA labels
- Smooth transitions and animations

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 6
- **Routing**: React Router v6
- **State Management**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Testing**: Vitest + React Testing Library
- **Styling**: Custom CSS with CSS variables

## Project Structure

```
src/
├── api/              # API client and endpoints
│   ├── client.ts     # Axios instance with interceptors
│   ├── posts.ts      # Post and comment endpoints
│   ├── reports.ts    # Report management endpoints
│   ├── admin.ts      # Admin-only endpoints
│   └── auth.ts       # Authentication endpoints
├── components/       # Reusable components
│   ├── Layout.tsx            # Main app layout with header/footer
│   ├── ProtectedRoute.tsx    # Route guard component
│   ├── AuthProvider.tsx      # Authentication context provider
│   ├── LikeButton.tsx        # Like/unlike button component
│   ├── Comment.tsx           # Comment display with threading
│   ├── CommentForm.tsx       # Comment/reply creation form
│   ├── ReportModal.tsx       # Content reporting modal
│   └── __tests__/            # Component tests
├── pages/            # Page components
│   ├── Posts.tsx             # Post listing with filtering
│   ├── PostDetail.tsx        # Single post view with comments
│   ├── AdminDashboard.tsx    # Admin moderation panel
│   └── Login.tsx             # Login page
├── hooks/            # Custom React hooks
│   └── useAuth.ts            # Authentication hook
├── types/            # TypeScript type definitions
│   └── index.ts
├── utils/            # Utility functions
│   └── formatDate.ts         # Date formatting helpers
├── styles/           # CSS stylesheets
│   ├── global.css            # Global styles and variables
│   └── *.css                 # Component-specific styles
├── test/             # Test configuration
│   └── setup.ts
├── App.tsx           # Root application component
└── main.tsx          # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and set VITE_API_URL to your backend API URL
```

### Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in watch mode
npm test -- --watch
```

### Code Quality

```bash
# Run type checking
npm run type-check

# Run linter
npm run lint
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
```

## Demo Credentials

For testing purposes, use these credentials:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User:**
- Email: `user@example.com`
- Password: `user123`

## Key Components

### PostDetail

The post detail page displays a single post with all its comments in a threaded view.

**Features:**
- Post content with metadata (author, date, category, like count)
- Like/unlike functionality
- Report post option
- Comment creation form
- Threaded comment display with collapse/expand
- Reply to comments (up to 3 levels deep)

### Comment

Recursive component that displays a comment and all its replies.

**Features:**
- Comment content with author and timestamp
- Like/unlike functionality
- Reply button (up to 3 levels)
- Delete button (author and admins only)
- Report button
- Collapsible replies

### AdminDashboard

Admin-only dashboard for content moderation.

**Features:**
- Real-time metrics display
- Report filtering by status
- Content preview in reports table
- Action buttons: Dismiss, Remove, Ban User
- Status badges and visual indicators

### ProtectedRoute

Route wrapper that enforces authentication and authorization.

**Features:**
- Checks authentication status
- Optionally requires admin role
- Shows loading state during auth check
- Redirects to login if not authenticated
- Redirects to home if not authorized

### ReportModal

Modal dialog for reporting inappropriate content.

**Features:**
- Report reason selection
- Optional detailed description
- Loading state during submission
- Error handling
- Success feedback

## API Integration

The application expects a REST API with the following endpoints:

### Posts
- `GET /api/posts` - List posts (with optional category filter)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like post
- `DELETE /api/posts/:id/like` - Unlike post

### Comments
- `GET /api/posts/:postId/comments` - Get post comments
- `POST /api/posts/:postId/comments` - Create comment
- `DELETE /api/posts/:postId/comments/:commentId` - Delete comment
- `POST /api/comments/:id/like` - Like comment
- `DELETE /api/comments/:id/like` - Unlike comment

### Reports
- `GET /api/reports` - List reports (with optional status filter)
- `POST /api/reports` - Create report
- `POST /api/reports/:id/dismiss` - Dismiss report
- `POST /api/reports/:id/resolve` - Resolve report with action

### Admin
- `GET /api/admin/metrics` - Get platform metrics
- `DELETE /api/admin/post/:id` - Remove post
- `DELETE /api/admin/comment/:id` - Remove comment
- `POST /api/admin/users/:id/ban` - Ban user
- `POST /api/admin/users/:id/unban` - Unban user

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/me` - Get current user

## Testing Strategy

### Unit Tests
- Component rendering and interaction
- Hook behavior and state management
- Utility function correctness

### Integration Tests
- User flows (login, create post, comment, report)
- API integration
- Route protection and navigation

### Key Test Files
- `LikeButton.test.tsx` - Like button functionality
- `ProtectedRoute.test.tsx` - Route protection logic
- `CommentForm.test.tsx` - Comment creation flow

## Styling Approach

The application uses custom CSS with CSS variables for theming.

**Design System:**
- Color palette with semantic naming
- Consistent spacing scale
- Responsive typography
- Reusable button styles
- Form input styles
- Shadow and elevation system

**CSS Variables:**
```css
--primary-color: #4f46e5
--danger-color: #ef4444
--success-color: #10b981
--border: #e5e7eb
--text-primary: #111827
```

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Sufficient color contrast

## Performance Optimizations

- Code splitting with React Router
- React Query caching and background refetching
- Optimistic UI updates
- Lazy loading of components
- Memoization where appropriate

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Rich text editor for posts and comments
- [ ] Image upload support
- [ ] Real-time notifications with WebSockets
- [ ] User profiles and avatars
- [ ] Search functionality
- [ ] Pagination for posts and comments
- [ ] Email notifications
- [ ] Dark mode
- [ ] PWA support
- [ ] Internationalization (i18n)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.
