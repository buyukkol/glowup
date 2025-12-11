# Social Features & Moderation API Documentation

## Overview

This document describes the social interaction and content moderation features added to the backend. The system supports comments on posts, likes on posts and comments, user reporting, and admin moderation capabilities.

## Features

### 1. Comments
Users can comment on posts, update their own comments, and delete their own comments.

**Endpoints:**
- `POST /api/posts/{postId}/comments` - Create a comment (auth required)
- `GET /api/posts/{postId}/comments` - List all comments on a post (paginated)
- `GET /api/posts/{postId}/comments/{commentId}` - Get a specific comment
- `PATCH /api/posts/{postId}/comments/{commentId}` - Update comment (owner only)
- `DELETE /api/posts/{postId}/comments/{commentId}` - Delete comment (owner only)

**Request Body (Create/Update):**
```json
{
  "content": "This is a great post!"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "content": "This is a great post!",
    "author": {
      "id": "uuid",
      "username": "username"
    },
    "postId": "uuid",
    "likeCount": 5,
    "reportCount": 0,
    "createdAt": "2025-01-01T12:00:00Z",
    "updatedAt": "2025-01-01T12:00:00Z"
  }
}
```

**Business Rules:**
- Comments must be 1-5000 characters
- Only comment owner can update/delete their own comments
- Comments are automatically deleted when post is deleted (cascade)

### 2. Likes
Users can like/unlike posts and comments. Each user can only like each post/comment once.

**Endpoints:**
- `POST /api/likes/posts/{postId}` - Toggle like on post (auth required)
- `POST /api/likes/comments/{commentId}` - Toggle like on comment (auth required)
- `GET /api/likes/posts/{postId}/likes` - List users who liked a post
- `GET /api/likes/comments/{commentId}/likes` - List users who liked a comment
- `GET /api/likes/posts/{postId}/check` - Check if current user liked a post (auth required)
- `GET /api/likes/comments/{commentId}/check` - Check if current user liked a comment (auth required)

**Response (Toggle):**
```json
{
  "success": true,
  "data": {
    "liked": true
  },
  "message": "Post liked"
}
```

**List Response:**
```json
{
  "success": true,
  "data": {
    "likes": [
      {
        "id": "uuid",
        "user": {
          "id": "uuid",
          "username": "username"
        },
        "createdAt": "2025-01-01T12:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "pages": 1
    }
  }
}
```

**Business Rules:**
- One like per user per post/comment (toggling removes the like)
- Likes are automatically deleted when post/comment is deleted (cascade)

### 3. Reports
Users can report inappropriate posts or comments. Admins can view, resolve, and delete reported content.

**User Endpoints:**
- `POST /api/reports` - Submit a report (auth required)

**Admin Endpoints:**
- `GET /api/reports` - List all reports (admin only, paginated, filterable)
- `GET /api/reports/{reportId}` - Get report details (admin only)
- `PATCH /api/reports/{reportId}/resolve` - Resolve/reject a report (admin only)
- `POST /api/reports/{reportId}/delete-content` - Delete reported content and resolve (admin only)

**Request Body (Create Report):**
```json
{
  "reason": "This post contains spam",
  "postId": "uuid"
}
```

Alternative:
```json
{
  "reason": "Harassing comment",
  "commentId": "uuid"
}
```

**Request Body (Resolve Report):**
```json
{
  "status": "resolved",
  "reason": "Content violates community guidelines"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "reason": "This post contains spam",
    "status": "pending",
    "user": {
      "id": "uuid",
      "username": "reporter"
    },
    "post": {
      "id": "uuid",
      "title": "Post Title"
    },
    "comment": null,
    "resolvedReason": null,
    "createdAt": "2025-01-01T12:00:00Z",
    "updatedAt": "2025-01-01T12:00:00Z"
  }
}
```

**Query Parameters (List Reports):**
- `status` - Filter by status (pending, resolved, rejected)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `sortBy` - Sort field (createdAt, updatedAt)
- `sortOrder` - Sort direction (asc, desc)

**Business Rules:**
- Reports must have 5-500 character reason
- Either postId or commentId is required
- Reports can be in pending/resolved/rejected status
- Resolved reports cannot be reopened
- Deleting reported content automatically marks report as resolved

### 4. Post Search
Search posts by text, category, and/or user with pagination and sorting.

**Endpoint:**
- `GET /api/posts/search` - Search posts

**Query Parameters:**
- `q` - Search query text (searches title and content)
- `categoryId` - Filter by category UUID
- `userId` - Filter by author UUID
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `sortBy` - Sort field (createdAt, updatedAt)
- `sortOrder` - Sort direction (asc, desc)

**Response:**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "uuid",
        "title": "Post Title",
        "content": "Post content...",
        "author": {
          "id": "uuid",
          "username": "author"
        },
        "commentCount": 5,
        "likeCount": 10,
        "createdAt": "2025-01-01T12:00:00Z",
        "updatedAt": "2025-01-01T12:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
}
```

## Authentication & Authorization

### Role-Based Access Control
- **User role**: Can create/read content, comment, like, report
- **Admin role**: Can view all reports, resolve reports, delete content

### Authentication
All protected endpoints require a Bearer JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Data Model

### User
```prisma
model User {
  id        String     @id @default(uuid())
  email     String     @unique
  password  String
  role      String     @default("user")  // "user" or "admin"
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
  profile   Profile?
  posts     Post[]
  comments  Comment[]
  likes     Like[]
  reports   Report[]
}
```

### Comment
```prisma
model Comment {
  id        String     @id @default(uuid())
  content   String
  authorId  String?
  author    User?
  postId    String
  post      Post
  likes     Like[]
  reports   Report[]
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
}
```

### Like
```prisma
model Like {
  id        String     @id @default(uuid())
  userId    String
  user      User
  postId    String?
  post      Post?
  commentId String?
  comment   Comment?
  createdAt DateTime   @default(now())

  @@unique([userId, postId])
  @@unique([userId, commentId])
}
```

### Report
```prisma
model Report {
  id        String     @id @default(uuid())
  reason    String
  status    String     @default("pending")  // "pending", "resolved", "rejected"
  userId    String
  user      User
  postId    String?
  post      Post?
  commentId String?
  comment   Comment?
  resolvedBy String?
  resolvedReason String?
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
}
```

## Pagination & Sorting

All list endpoints support pagination:
- `page` - Page number (starts at 1)
- `limit` - Items per page (default: 10, max: 100)

Responses include pagination metadata:
```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

Sorting endpoints support:
- `sortBy` - Field to sort by (createdAt, updatedAt, etc.)
- `sortOrder` - Direction (asc, desc)

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message"
}
```

Common HTTP Status Codes:
- 200 - Success
- 201 - Created
- 400 - Bad Request (validation error)
- 401 - Unauthorized (missing/invalid auth)
- 403 - Forbidden (insufficient permissions)
- 404 - Not Found
- 409 - Conflict (duplicate/constraint violation)
- 500 - Internal Server Error

## OpenAPI/Swagger Documentation

Full API documentation is available in `openapi.yaml`. To view the documentation:

1. Copy the `openapi.yaml` file to your API documentation tool (Swagger UI, Redoc, etc.)
2. Or use an online viewer: https://editor.swagger.io/

## Testing

Integration tests are provided in `src/__tests__/social.test.ts`. Run tests with:

```bash
npm test
```

Tests cover:
- Creating/updating/deleting comments
- Toggling likes on posts and comments
- Listing likes with pagination
- Creating reports
- Resolving reports
- Deleting reported content
- Business rule enforcement

## Environment Setup

Create a `.env` file with the following variables:

```
DATABASE_URL="postgresql://user:password@localhost:5432/social_db"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
NODE_ENV="development"
PORT=3000
```

## Database Migration

To apply the schema changes to your database:

```bash
npm run prisma:migrate
npm run prisma:seed
```

This will:
1. Create the necessary tables and relationships
2. Seed sample data (admin user, regular user, categories)

## API Usage Examples

### Create a Comment
```bash
curl -X POST http://localhost:3000/api/posts/post-123/comments \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"content": "Great post!"}'
```

### Like a Post
```bash
curl -X POST http://localhost:3000/api/likes/posts/post-123 \
  -H "Authorization: Bearer <token>"
```

### Search Posts
```bash
curl "http://localhost:3000/api/posts/search?q=technology&categoryId=cat-123&page=1&limit=10"
```

### Submit a Report
```bash
curl -X POST http://localhost:3000/api/reports \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"reason": "Spam content", "postId": "post-123"}'
```

### List Reports (Admin)
```bash
curl "http://localhost:3000/api/reports?status=pending&page=1&limit=10" \
  -H "Authorization: Bearer <admin-token>"
```

### Resolve Report (Admin)
```bash
curl -X PATCH http://localhost:3000/api/reports/report-123/resolve \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"status": "resolved", "reason": "Content violates guidelines"}'
```

## Performance Considerations

- All list endpoints are paginated to prevent large data transfers
- Database indexes are created on frequently queried fields:
  - Comment.postId, Comment.authorId, Comment.createdAt
  - Like.userId, Like.postId, Like.commentId
  - Report.userId, Report.postId, Report.commentId, Report.status
  - Post.authorId, Post.createdAt
- Unique constraints on Like (userId + postId/commentId) prevent duplicates

## Future Enhancements

Potential features for future development:
- Comment threads/nested replies
- Like notifications
- Spam detection algorithms
- Content moderation workflows
- Audit logs for admin actions
- Rate limiting on reports/comments
- Email notifications for report outcomes
