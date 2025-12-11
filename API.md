# API Documentation

This document describes the expected API endpoints that the frontend application integrates with.

## Base URL

```
http://localhost:3000/api
```

Configure via environment variable: `VITE_API_URL`

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

The token is stored in localStorage with key `authToken` and automatically added by the Axios interceptor.

---

## Authentication Endpoints

### POST /auth/login

Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-123",
    "username": "johndoe",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

**Errors:**
- `401 Unauthorized` - Invalid credentials
- `400 Bad Request` - Missing or invalid fields

---

### POST /auth/register

Register a new user account.

**Request:**
```json
{
  "username": "johndoe",
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-123",
    "username": "johndoe",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

**Errors:**
- `409 Conflict` - Email or username already exists
- `400 Bad Request` - Invalid input

---

### GET /auth/me

Get current authenticated user.

**Headers:** Requires `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "id": "user-123",
  "username": "johndoe",
  "email": "user@example.com",
  "role": "user",
  "createdAt": "2024-01-01T00:00:00Z",
  "isBanned": false
}
```

**Errors:**
- `401 Unauthorized` - Invalid or expired token

---

## Post Endpoints

### GET /posts

Get list of posts with optional category filter.

**Query Parameters:**
- `category` (optional): Filter by category (e.g., "Technology", "Gaming")

**Response:** `200 OK`
```json
[
  {
    "id": "post-123",
    "title": "How to build a React app",
    "content": "In this post, I'll show you...",
    "category": "Technology",
    "authorId": "user-123",
    "author": {
      "id": "user-123",
      "username": "johndoe",
      "role": "user"
    },
    "likeCount": 15,
    "commentCount": 8,
    "isLiked": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

---

### GET /posts/:id

Get a single post by ID.

**Response:** `200 OK`
```json
{
  "id": "post-123",
  "title": "How to build a React app",
  "content": "In this post, I'll show you...",
  "category": "Technology",
  "authorId": "user-123",
  "author": {
    "id": "user-123",
    "username": "johndoe",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2024-01-01T00:00:00Z"
  },
  "likeCount": 15,
  "commentCount": 8,
  "isLiked": true,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z",
  "isRemoved": false
}
```

**Errors:**
- `404 Not Found` - Post doesn't exist

---

### POST /posts

Create a new post.

**Headers:** Requires authentication

**Request:**
```json
{
  "title": "My New Post",
  "content": "This is the content of my post...",
  "category": "General"
}
```

**Response:** `201 Created`
```json
{
  "id": "post-456",
  "title": "My New Post",
  "content": "This is the content of my post...",
  "category": "General",
  "authorId": "user-123",
  "author": {
    "id": "user-123",
    "username": "johndoe",
    "role": "user"
  },
  "likeCount": 0,
  "commentCount": 0,
  "isLiked": false,
  "createdAt": "2024-01-20T14:00:00Z",
  "updatedAt": "2024-01-20T14:00:00Z"
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `400 Bad Request` - Invalid input

---

### DELETE /posts/:id

Delete a post. Only author or admin can delete.

**Headers:** Requires authentication

**Response:** `204 No Content`

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not authorized to delete
- `404 Not Found` - Post doesn't exist

---

### POST /posts/:id/like

Like a post.

**Headers:** Requires authentication

**Response:** `200 OK`
```json
{
  "likeCount": 16,
  "isLiked": true
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Post doesn't exist

---

### DELETE /posts/:id/like

Unlike a post.

**Headers:** Requires authentication

**Response:** `200 OK`
```json
{
  "likeCount": 15,
  "isLiked": false
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Post doesn't exist

---

## Comment Endpoints

### GET /posts/:postId/comments

Get all comments for a post (flat list, frontend builds tree).

**Response:** `200 OK`
```json
[
  {
    "id": "comment-123",
    "content": "Great post!",
    "postId": "post-123",
    "authorId": "user-456",
    "author": {
      "id": "user-456",
      "username": "janedoe",
      "role": "user"
    },
    "parentId": null,
    "likeCount": 5,
    "isLiked": false,
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z",
    "isRemoved": false
  },
  {
    "id": "comment-124",
    "content": "Thanks!",
    "postId": "post-123",
    "authorId": "user-123",
    "author": {
      "id": "user-123",
      "username": "johndoe",
      "role": "user"
    },
    "parentId": "comment-123",
    "likeCount": 2,
    "isLiked": true,
    "createdAt": "2024-01-15T11:05:00Z",
    "updatedAt": "2024-01-15T11:05:00Z",
    "isRemoved": false
  }
]
```

---

### POST /posts/:postId/comments

Create a new comment or reply.

**Headers:** Requires authentication

**Request:**
```json
{
  "content": "This is my comment",
  "parentId": null
}
```

For a reply:
```json
{
  "content": "This is my reply",
  "parentId": "comment-123"
}
```

**Response:** `201 Created`
```json
{
  "id": "comment-125",
  "content": "This is my comment",
  "postId": "post-123",
  "authorId": "user-789",
  "author": {
    "id": "user-789",
    "username": "bobsmith",
    "role": "user"
  },
  "parentId": null,
  "likeCount": 0,
  "isLiked": false,
  "createdAt": "2024-01-15T12:00:00Z",
  "updatedAt": "2024-01-15T12:00:00Z",
  "isRemoved": false
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Post or parent comment doesn't exist
- `400 Bad Request` - Invalid input

---

### DELETE /posts/:postId/comments/:commentId

Delete a comment. Only author or admin can delete.

**Headers:** Requires authentication

**Response:** `204 No Content`

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not authorized
- `404 Not Found` - Comment doesn't exist

---

### POST /comments/:id/like

Like a comment.

**Headers:** Requires authentication

**Response:** `200 OK`
```json
{
  "likeCount": 6,
  "isLiked": true
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Comment doesn't exist

---

### DELETE /comments/:id/like

Unlike a comment.

**Headers:** Requires authentication

**Response:** `200 OK`
```json
{
  "likeCount": 5,
  "isLiked": false
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Comment doesn't exist

---

## Report Endpoints

### POST /reports

Create a new report.

**Headers:** Requires authentication

**Request:**
```json
{
  "contentType": "post",
  "contentId": "post-123",
  "reason": "spam",
  "details": "This post is clearly spam advertising a product"
}
```

**Reason Options:**
- `spam`
- `harassment`
- `inappropriate`
- `misinformation`
- `other`

**Response:** `201 Created`
```json
{
  "id": "report-123",
  "reporterId": "user-456",
  "reporter": {
    "id": "user-456",
    "username": "janedoe",
    "role": "user"
  },
  "contentType": "post",
  "contentId": "post-123",
  "reason": "spam",
  "status": "pending",
  "createdAt": "2024-01-15T13:00:00Z"
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `404 Not Found` - Content doesn't exist
- `400 Bad Request` - Invalid input

---

### GET /reports

Get all reports (admin only). Can filter by status.

**Headers:** Requires authentication (admin role)

**Query Parameters:**
- `status` (optional): Filter by status (`pending`, `dismissed`, `resolved`)

**Response:** `200 OK`
```json
[
  {
    "id": "report-123",
    "reporterId": "user-456",
    "reporter": {
      "id": "user-456",
      "username": "janedoe",
      "email": "jane@example.com",
      "role": "user"
    },
    "contentType": "post",
    "contentId": "post-123",
    "content": {
      "id": "post-123",
      "title": "Spam post title",
      "content": "Buy our product now...",
      "authorId": "user-999",
      "author": {
        "id": "user-999",
        "username": "spammer",
        "role": "user"
      }
    },
    "reason": "spam",
    "status": "pending",
    "createdAt": "2024-01-15T13:00:00Z",
    "resolvedAt": null,
    "resolvedBy": null
  }
]
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin

---

### POST /reports/:id/dismiss

Dismiss a report without taking action (admin only).

**Headers:** Requires authentication (admin role)

**Response:** `200 OK`
```json
{
  "id": "report-123",
  "status": "dismissed",
  "resolvedAt": "2024-01-15T14:00:00Z",
  "resolvedBy": "admin-user-id"
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin
- `404 Not Found` - Report doesn't exist

---

### POST /reports/:id/resolve

Resolve a report with action (admin only).

**Headers:** Requires authentication (admin role)

**Request:**
```json
{
  "action": "remove"
}
```

**Action Options:**
- `remove` - Remove the reported content
- `ban` - Ban the content author

**Response:** `200 OK`
```json
{
  "id": "report-123",
  "status": "resolved",
  "resolvedAt": "2024-01-15T14:00:00Z",
  "resolvedBy": "admin-user-id"
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin
- `404 Not Found` - Report doesn't exist
- `400 Bad Request` - Invalid action

---

## Admin Endpoints

All admin endpoints require authentication with admin role.

### GET /admin/metrics

Get platform metrics.

**Headers:** Requires authentication (admin role)

**Response:** `200 OK`
```json
{
  "activeUsers": 150,
  "postsToday": 23,
  "pendingReports": 5,
  "totalPosts": 1247,
  "totalComments": 5832
}
```

**Metric Definitions:**
- `activeUsers`: Users who logged in within last 24 hours
- `postsToday`: Posts created today (UTC)
- `pendingReports`: Reports with status "pending"
- `totalPosts`: All posts (excluding removed)
- `totalComments`: All comments (excluding removed)

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin

---

### DELETE /admin/post/:id

Remove a post (admin action).

**Headers:** Requires authentication (admin role)

**Response:** `204 No Content`

**Note:** This marks the post as removed rather than deleting it from database.

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin
- `404 Not Found` - Post doesn't exist

---

### DELETE /admin/comment/:id

Remove a comment (admin action).

**Headers:** Requires authentication (admin role)

**Response:** `204 No Content`

**Note:** This marks the comment as removed rather than deleting it from database.

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin
- `404 Not Found` - Comment doesn't exist

---

### POST /admin/users/:id/ban

Ban a user (admin action).

**Headers:** Requires authentication (admin role)

**Response:** `200 OK`
```json
{
  "id": "user-999",
  "username": "spammer",
  "isBanned": true
}
```

**Effects:**
- User cannot login
- User's existing session is invalidated
- User's content remains visible but marked

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin or trying to ban another admin
- `404 Not Found` - User doesn't exist

---

### POST /admin/users/:id/unban

Unban a user (admin action).

**Headers:** Requires authentication (admin role)

**Response:** `200 OK`
```json
{
  "id": "user-999",
  "username": "spammer",
  "isBanned": false
}
```

**Errors:**
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not admin
- `404 Not Found` - User doesn't exist

---

## Error Response Format

All errors follow this format:

```json
{
  "error": {
    "message": "Human readable error message",
    "code": "ERROR_CODE",
    "details": {}
  }
}
```

**Common HTTP Status Codes:**
- `200 OK` - Success
- `201 Created` - Resource created
- `204 No Content` - Success with no response body
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Authentication required or invalid
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource doesn't exist
- `409 Conflict` - Resource already exists
- `500 Internal Server Error` - Server error

---

## Rate Limiting

Consider implementing rate limiting on the backend:

- Authentication endpoints: 5 requests per minute
- Report creation: 10 requests per hour per user
- Comment creation: 30 requests per hour per user
- Admin actions: No limit (or higher limit)

---

## CORS Configuration

The backend should allow CORS requests from the frontend origin:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

---

## WebSocket Events (Future Enhancement)

For real-time updates, consider implementing WebSocket connections:

**Events to emit:**
- `comment:created` - New comment on a post
- `post:liked` - Post like count changed
- `comment:liked` - Comment like count changed
- `report:created` - New report (admin only)
- `metrics:updated` - Metrics changed (admin only)

---

## Data Validation

**Email:**
- Must be valid email format
- Maximum 255 characters

**Username:**
- 3-30 characters
- Alphanumeric and underscore only
- Case insensitive unique

**Password:**
- Minimum 8 characters
- Must contain letter and number (recommended)

**Post Title:**
- 5-200 characters
- Required

**Post/Comment Content:**
- 1-10000 characters
- Required

**Category:**
- One of: General, Technology, Gaming, News, Discussion
- Case sensitive

---

## Pagination (Future Enhancement)

Add pagination support for large datasets:

**Query Parameters:**
```
?page=1&limit=20
```

**Response Headers:**
```
X-Total-Count: 247
X-Page: 1
X-Per-Page: 20
X-Total-Pages: 13
```

**Endpoints to paginate:**
- GET /posts
- GET /posts/:id/comments
- GET /reports

---

## Caching Strategy

**Recommended cache headers:**

- Posts list: `Cache-Control: public, max-age=60`
- Single post: `Cache-Control: public, max-age=300`
- User profile: `Cache-Control: private, max-age=3600`
- Admin metrics: `Cache-Control: private, max-age=30, must-revalidate`

---

## Testing the API

Use tools like:
- Postman or Insomnia for manual testing
- curl for command-line testing
- Jest + Supertest for automated API tests

**Example curl request:**

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get posts (with token)
curl http://localhost:3000/api/posts \
  -H "Authorization: Bearer <your-token>"

# Create comment
curl -X POST http://localhost:3000/api/posts/post-123/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{"content":"Great post!","parentId":null}'
```

---

This API documentation should serve as a contract between the frontend and backend teams.
