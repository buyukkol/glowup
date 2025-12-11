# Application Screenshots and User Flows

## Overview

This document describes the key screens and user flows in the Community Forum MVP application.

## Public Pages

### 1. Posts Listing Page (`/`)

**Route:** `/`  
**Access:** Public (no authentication required)

**Features:**
- Category filter buttons at the top (All, General, Technology, Gaming, News, Discussion)
- Grid of post cards showing:
  - Category badge
  - Post title (clickable)
  - Content preview (truncated to 200 chars)
  - Author name with admin badge if applicable
  - Like count and comment count
  - Post date (relative time)

**User Actions:**
- Click category buttons to filter posts
- Click post title to view full post and comments
- View post metadata at a glance

**Visual Elements:**
- Clean card layout with hover effects
- Active category button highlighted in primary color
- Category badges in muted colors
- Post stats with emoji icons (❤️ for likes, 💬 for comments)

---

### 2. Post Detail Page (`/posts/:id`)

**Route:** `/posts/:id`  
**Access:** Public (comments/likes require authentication)

**Features:**

**Post Section:**
- Breadcrumb navigation
- Category badge
- Post title (large heading)
- Author info with admin badge if applicable
- Post date
- Full post content
- Like button with count
- Report button (authenticated users only, not for own posts)
- Comment count

**Comments Section:**
- Comment creation form (authenticated users only)
- Threaded comment display (up to 3 levels)
- Each comment shows:
  - Author name with admin badge
  - Comment date
  - Comment content
  - Like button with count
  - Reply button (up to level 3)
  - Delete button (author and admins only)
  - Report button (authenticated users only)
- Collapsible reply threads with toggle button

**User Actions:**
- Like/unlike post
- Report post (if not author)
- Create top-level comment
- Like/unlike comments
- Reply to comments (up to 3 levels)
- Delete own comments
- Report comments
- Collapse/expand comment threads

**Visual Elements:**
- Large, readable post content
- Clear visual hierarchy
- Indented comment threads (different levels have different margins)
- Hover effects on interactive elements
- Smooth transitions for collapsing/expanding

---

## Authentication

### 3. Login Page (`/login`)

**Route:** `/login`  
**Access:** Public

**Features:**
- Login form with email and password fields
- Submit button with loading state
- Error message display
- Demo credentials box showing test accounts

**User Actions:**
- Enter email and password
- Submit login form
- View demo credentials for quick testing

**Visual Elements:**
- Centered login card
- Clear form labels
- Demo credentials in highlighted box
- Loading spinner on submit button during authentication

**Demo Credentials Displayed:**
```
Admin: admin@example.com / admin123
User: user@example.com / user123
```

---

## Protected Pages (Authenticated Users)

### 4. Comment and Reply Flow

**Access:** Requires authentication

**Comment Creation:**
1. User enters text in comment form at top of comments section
2. Click "Post Comment" button
3. Comment appears immediately in list (optimistic update)
4. Comment count increments

**Reply Creation:**
1. Click "Reply" button on any comment (up to level 2)
2. Modal overlay appears with reply form
3. User enters reply text
4. Click "Reply" button or "Cancel" to close
5. Reply appears nested under parent comment

**Visual Elements:**
- Textarea with placeholder text
- Action buttons aligned right
- Reply modal with backdrop
- Loading states during submission

---

### 5. Report Flow

**Access:** Requires authentication

**Steps:**
1. User clicks "Report" button on post or comment
2. Report modal opens with form:
   - Reason dropdown (required):
     - Spam or advertising
     - Harassment or bullying
     - Inappropriate content
     - Misinformation
     - Other
   - Additional details textarea (optional)
3. User selects reason and optionally provides details
4. Click "Submit Report"
5. Success message appears
6. Modal closes

**Visual Elements:**
- Modal overlay with backdrop
- Close button (X) in header
- Dropdown select for reason
- Large textarea for details
- Action buttons (Cancel, Submit Report)
- Error display if submission fails

---

## Admin Pages (Admin Only)

### 6. Admin Dashboard (`/admin`)

**Route:** `/admin`  
**Access:** Admin role required (protected route)

**Features:**

**Metrics Section:**
- Grid of metric cards displaying:
  - Active Users (large number)
  - Posts Today (large number)
  - Pending Reports (large number)
  - Total Posts (large number)
  - Total Comments (large number)
- Auto-refreshes every 30 seconds

**Reports Section:**
- Filter buttons: Pending, Dismissed, Resolved, All
- Reports table with columns:
  - Type (post/comment badge)
  - Reason (badge)
  - Content Preview (truncated)
  - Reporter (username)
  - Date (full format)
  - Status (badge with color coding)
  - Actions (buttons)

**Admin Actions (for pending reports):**
- **Dismiss**: Mark as reviewed, no action taken
- **Remove**: Delete the reported content
- **Ban User**: Ban the content author (with confirmation)

**User Actions:**
- Toggle between report status filters
- View report details in table
- Take moderation actions on pending reports
- See resolved/dismissed report history

**Visual Elements:**
- Large metric cards with prominent numbers
- Color-coded status badges:
  - Pending: Yellow/amber
  - Dismissed: Gray
  - Resolved: Green
- Color-coded content type badges:
  - Post: Purple
  - Comment: Green
- Confirmation dialogs for destructive actions
- Responsive table layout
- Visual distinction for pending reports (highlighted row)

---

## Layout Components

### Header (All Pages)

**Features:**
- Logo/site name (clickable, goes to home)
- Navigation links:
  - "Posts" (home)
  - "Admin" (admin users only)
- User section (right side):
  - Username with admin badge if applicable
  - Logout button (authenticated users)
  - Login link (unauthenticated users)

**Visual Elements:**
- Sticky header that stays at top on scroll
- White background with subtle shadow
- Primary color for logo
- Hover effects on links

### Footer (All Pages)

**Features:**
- Copyright text
- Centered layout

**Visual Elements:**
- Light background
- Subtle top border
- Muted text color

---

## Responsive Design

### Mobile (< 768px)
- Stack navigation vertically
- Full-width content
- Simplified table layout on admin dashboard
- Reduced comment indentation
- Touch-friendly button sizes

### Tablet (768px - 1024px)
- Two-column metric grid on admin
- Comfortable spacing
- Readable text sizes

### Desktop (> 1024px)
- Multi-column metric grid
- Maximum content width for readability
- Hover effects more prominent
- Side-by-side layouts where appropriate

---

## Loading States

**Used throughout the application:**
- Spinner with "Loading..." text for page loads
- Disabled buttons with "Loading..." text during actions
- Skeleton screens could be added in future

**Visual Elements:**
- Centered spinner animation
- Rotating border animation
- Muted text

---

## Error States

**Error handling patterns:**
- Inline error messages below forms (red background)
- Error pages for 404/not found
- Error messages in admin dashboard for failed actions
- Network error handling with retry prompts

**Visual Elements:**
- Red background for error messages
- Clear error text
- Action buttons to retry or go back

---

## Interaction Details

### Like Button States
1. **Unliked**: White heart emoji (🤍), count, border
2. **Liked**: Red heart emoji (❤️), count, red border
3. **Hover**: Border color changes
4. **Loading**: Reduced opacity
5. **Disabled**: Grayed out

### Button States
1. **Default**: Solid color, readable text
2. **Hover**: Slightly darker shade
3. **Active/Pressed**: Even darker
4. **Disabled**: Reduced opacity, cursor not-allowed
5. **Loading**: Shows "Loading..." text

### Form States
1. **Default**: Gray border
2. **Focus**: Primary color border with subtle shadow
3. **Error**: Red border
4. **Disabled**: Gray background, reduced opacity

---

## Color Scheme

**Primary Colors:**
- Primary: `#4f46e5` (Indigo) - used for brand, buttons, links
- Danger: `#ef4444` (Red) - used for delete, ban, warnings
- Warning: `#f59e0b` (Amber) - used for pending status
- Success: `#10b981` (Green) - used for resolved status

**Neutral Colors:**
- Background: `#ffffff` (White)
- Surface: `#f9fafb` (Light gray)
- Border: `#e5e7eb` (Gray)
- Text Primary: `#111827` (Near black)
- Text Secondary: `#6b7280` (Gray)
- Text Muted: `#9ca3af` (Light gray)

---

## Accessibility Features

- Semantic HTML (header, main, footer, article, nav)
- ARIA labels on interactive elements
- Keyboard navigation support (tab, enter, escape)
- Focus indicators on all interactive elements
- Sufficient color contrast (WCAG AA compliant)
- Alt text on images (when added)
- Screen reader friendly structure

---

## Animation & Transitions

**Used throughout:**
- Button hover transitions (0.2s)
- Border color transitions on focus (0.2s)
- Modal fade in/out
- Spinner rotation animation
- Smooth scrolling
- Hover shadows on cards

---

## Typography

**Headings:**
- H1: 2.5rem, weight 600
- H2: 1.5-2rem, weight 600
- H3: 1.25rem, weight 600

**Body:**
- Base: 1rem, line-height 1.5
- Small: 0.875rem
- Extra small: 0.75rem

**Font Family:**
- System font stack for performance and native feel

---

## Screenshots Checklist

To properly document this application with screenshots, capture:

1. ✅ Posts listing page with category filter
2. ✅ Post detail page with full content
3. ✅ Threaded comments section (showing 2-3 levels)
4. ✅ Comment form and reply modal
5. ✅ Report modal for content reporting
6. ✅ Login page with demo credentials
7. ✅ Admin dashboard - metrics section
8. ✅ Admin dashboard - reports table
9. ✅ Admin dashboard - filtering in action
10. ✅ Mobile responsive views
11. ✅ Like button states (liked and unliked)
12. ✅ Loading states
13. ✅ Error states

---

## User Journey Examples

### Journey 1: New User Viewing Content
1. Land on posts listing page
2. See list of posts with previews
3. Click Technology category filter
4. See filtered posts
5. Click on a post title
6. Read full post and comments
7. See "Log in to comment" prompt
8. Click login link

### Journey 2: User Creating Comment
1. Log in with credentials
2. Navigate to post detail
3. Read post content
4. Scroll to comments section
5. Type comment in form
6. Click "Post Comment"
7. See comment appear in list
8. See comment count increment

### Journey 3: User Reporting Content
1. Browse posts while logged in
2. See inappropriate comment
3. Click "Report" button on comment
4. Select reason "Harassment or bullying"
5. Add details in textarea
6. Click "Submit Report"
7. See success message
8. Report added to admin queue

### Journey 4: Admin Moderating Content
1. Log in as admin
2. See "Admin" link in header
3. Navigate to admin dashboard
4. See metrics showing 5 pending reports
5. Click "Pending" filter
6. Review report details in table
7. Click "Remove" on inappropriate comment
8. Confirm action
9. Comment removed, report marked resolved
10. Metrics updated automatically

---

## Notes for Screenshots

When taking screenshots for documentation:

- Use demo data with realistic content
- Show various states (empty, populated, loading, error)
- Include both light and responsive views
- Highlight interactive elements
- Show before/after states for actions
- Include cursor/hover states where relevant
- Add annotations or callouts for key features
- Use consistent browser chrome or crop it out
- Maintain consistent zoom level
- Use high resolution for clarity

This documentation serves as a visual guide for the application's user interface and user experience flows.
