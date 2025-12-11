# Auth & Posts Backend

A comprehensive backend system for managing user authentication, profiles, and posts using Express.js, Prisma, and JWT.

## Features

- **User Authentication**: Signup and login with JWT tokens
- **Profile Management**: Create and update user profiles
- **Post Management**: Create, read, update, delete posts with category support
- **Anonymous Posts**: Support for anonymous post creation
- **Category System**: Pre-seeded categories for post organization
- **Pagination**: Efficient post listing with pagination
- **Request Validation**: Zod schema validation for all endpoints
- **Error Handling**: Comprehensive error handling and logging
- **CORS Support**: Cross-origin request handling

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **Testing**: Jest

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database

### Installation

1. Clone the repository and navigate to the project directory:
```bash
cd /path/to/project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
DATABASE_URL="postgresql://user:password@localhost:5432/auth_posts_db"
JWT_SECRET="your-secure-secret-key"
JWT_EXPIRY="7d"
NODE_ENV="development"
PORT=3000
```

4. Generate Prisma client:
```bash
npm run prisma:generate
```

5. Run database migrations and seed:
```bash
npm run db:reset
```

Or separately:
```bash
npm run prisma:migrate
npm run prisma:seed
```

### Development

Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Building

Build the TypeScript code:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## API Endpoints

### Authentication

- **POST** `/api/auth/signup` - Register a new user
  - Body: `{ email, password, username }`
  - Returns: `{ user, token }`

- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: `{ user, token }`

- **GET** `/api/auth/profile` - Get current user profile (requires auth)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ user }`

- **PATCH** `/api/auth/profile` - Update current user profile (requires auth)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ username?, bio?, avatar? }`
  - Returns: `{ user }`

### Posts

- **POST** `/api/posts` - Create a post
  - Body: `{ title, content, anonymous?, categories? }`
  - Returns: `{ post }`

- **GET** `/api/posts` - List posts with pagination
  - Query: `page=1&limit=10&categoryId?=<id>`
  - Returns: `{ posts, pagination }`

- **GET** `/api/posts/:postId` - Get a specific post
  - Returns: `{ post }`

- **GET** `/api/posts/user/:userId` - Get user's posts
  - Query: `page=1&limit=10`
  - Returns: `{ posts, pagination }`

- **PATCH** `/api/posts/:postId` - Update a post (requires auth & ownership)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ title?, content?, categories? }`
  - Returns: `{ post }`

- **DELETE** `/api/posts/:postId` - Delete a post (requires auth & ownership)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ success }`

### Categories

- **GET** `/api/categories` - List all categories
  - Returns: `{ categories }`

- **GET** `/api/categories/:categoryId` - Get category with posts
  - Returns: `{ category }`

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Project Structure

```
.
├── src/
│   ├── __tests__/              # Test files
│   │   ├── auth.test.ts
│   │   ├── post.test.ts
│   │   ├── integration.test.ts
│   │   └── setup.ts
│   ├── config/                 # Configuration
│   │   └── index.ts
│   ├── lib/                    # Utilities and libraries
│   │   ├── auth.ts            # JWT & password utilities
│   │   ├── db.ts              # Prisma client
│   │   └── logger.ts          # Logging
│   ├── middleware/             # Express middleware
│   │   ├── auth.ts            # Authentication middleware
│   │   ├── errorHandler.ts    # Error handling
│   │   └── validation.ts      # Request validation
│   ├── routes/                 # API route handlers
│   │   ├── auth.ts
│   │   ├── post.ts
│   │   └── category.ts
│   ├── schemas/                # Zod validation schemas
│   │   ├── auth.ts
│   │   └── post.ts
│   ├── services/               # Business logic
│   │   ├── auth.ts
│   │   └── post.ts
│   ├── types/                  # TypeScript types
│   │   └── express.ts
│   └── index.ts               # Application entry point
├── prisma/
│   ├── schema.prisma          # Prisma schema
│   ├── seed.ts                # Database seed script
│   └── migrations/            # Database migrations
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Database Schema

### User
- `id`: UUID (primary key)
- `email`: String (unique)
- `password`: String (hashed)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Profile
- `id`: UUID (primary key)
- `userId`: UUID (foreign key)
- `username`: String (unique)
- `bio`: String (optional)
- `avatar`: String (optional)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Post
- `id`: UUID (primary key)
- `title`: String
- `content`: String
- `anonymous`: Boolean
- `authorId`: UUID (foreign key, nullable)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Category
- `id`: UUID (primary key)
- `name`: String (unique)
- `slug`: String (unique)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Post-Category (Many-to-Many)
- `postId`: UUID (foreign key)
- `categoryId`: UUID (foreign key)

## Security Features

- **Password Hashing**: bcryptjs with 10 salt rounds
- **JWT Tokens**: Secure token-based authentication
- **CORS**: Configurable cross-origin request handling
- **Input Validation**: Zod schema validation on all endpoints
- **Ownership Checks**: Users can only modify their own posts
- **Error Messages**: Safe error messages without leaking sensitive information

## Error Handling

The API returns structured error responses:

```json
{
  "success": false,
  "error": "Error message"
}
```

Common HTTP status codes:
- `200`: Successful request
- `201`: Resource created
- `400`: Validation error
- `401`: Unauthorized / Invalid token
- `403`: Forbidden (no permission)
- `404`: Not found
- `409`: Conflict (e.g., email already exists)
- `500`: Internal server error

## Logging

The application includes a logger with different log levels:
- `debug`: Detailed debugging information
- `info`: General information messages
- `warn`: Warning messages
- `error`: Error messages

## Environment Variables

- `DATABASE_URL`: PostgreSQL connection string (required)
- `JWT_SECRET`: Secret key for JWT signing (required)
- `JWT_EXPIRY`: JWT token expiration time (default: "7d")
- `NODE_ENV`: Environment mode (development/production)
- `PORT`: Server port (default: 3000)

## License

ISC
