# Derdim Var MVP

A full-stack application with a Node.js/Express backend and React frontend, orchestrated with Docker Compose.

## 🚀 Tech Stack

### Backend
- **Runtime**: Node.js 18
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL 15

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Dev Server**: Hot Module Replacement (HMR)

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL with persistent volumes
- **Development**: Hot-reload for both frontend and backend

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Docker](https://docs.docker.com/get-docker/) (version 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0+)
- [Node.js](https://nodejs.org/) (version 18+) - for local development without Docker
- [npm](https://www.npmjs.com/) (version 9+)

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd derdim-var-mvp
```

### 2. Configure Environment Variables

Copy the example environment file and modify it if needed:

```bash
cp .env.example .env
```

The default values are suitable for local development. The `.env` file contains:
- PostgreSQL credentials
- Database connection string
- API URL for the frontend

### 3. Start the Application with Docker Compose

Start all services (PostgreSQL, Backend, Frontend) with a single command:

```bash
docker compose up
```

Or run in detached mode:

```bash
docker compose up -d
```

The first time you run this command, Docker will:
1. Build the backend and frontend images
2. Pull the PostgreSQL image
3. Create the network and volumes
4. Start all containers
5. Run Prisma migrations to set up the database schema

### 4. Access the Application

Once all containers are running and healthy:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Backend Health Check**: http://localhost:3000/health
- **Database**: localhost:5432

## 🔧 Development

### Working with Docker Compose

**View logs:**
```bash
docker compose logs -f
```

**View logs for a specific service:**
```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f postgres
```

**Stop all services:**
```bash
docker compose down
```

**Stop and remove volumes (⚠️ this will delete your database):**
```bash
docker compose down -v
```

**Rebuild containers after dependency changes:**
```bash
docker compose up --build
```

### Local Development (Without Docker)

If you prefer to run services locally:

**Install dependencies:**
```bash
npm install
```

**Start PostgreSQL** (you'll need to run it separately or use the Docker Compose postgres service only):
```bash
docker compose up postgres -d
```

**Run backend:**
```bash
npm run dev:backend
```

**Run frontend:**
```bash
npm run dev:frontend
```

### Database Management

**Access Prisma Studio** (GUI for database):
```bash
cd backend
npm run prisma:studio
```

**Generate Prisma Client** (after schema changes):
```bash
cd backend
npm run prisma:generate
```

**Create a new migration:**
```bash
cd backend
npm run prisma:migrate
```

**Push schema changes without migration:**
```bash
cd backend
npm run prisma:push
```

## 📦 Project Structure

```
derdim-var-mvp/
├── backend/                 # Backend API
│   ├── prisma/             # Prisma schema and migrations
│   │   └── schema.prisma   # Database schema
│   ├── src/                # Source code
│   │   └── index.ts        # Main application file
│   ├── Dockerfile          # Backend Docker image
│   ├── healthcheck.sh      # Health check script
│   ├── package.json        # Backend dependencies
│   └── tsconfig.json       # TypeScript configuration
├── frontend/               # Frontend application
│   ├── public/            # Static assets
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── App.tsx        # Main App component
│   │   ├── main.tsx       # Application entry point
│   │   └── index.css      # Global styles
│   ├── Dockerfile         # Frontend Docker image
│   ├── healthcheck.sh     # Health check script
│   ├── index.html         # HTML template
│   ├── package.json       # Frontend dependencies
│   ├── tsconfig.json      # TypeScript configuration
│   └── vite.config.ts     # Vite configuration
├── docker-compose.yml     # Docker Compose configuration
├── .env.example           # Example environment variables
├── .gitignore            # Git ignore rules
├── .prettierrc           # Prettier configuration
├── package.json          # Root package.json (workspace)
└── README.md             # This file
```

## 🧪 Available Scripts

### Root Level

- `npm run dev` - Start all services with Docker Compose
- `npm run build` - Build both backend and frontend
- `npm run lint` - Run linting on all workspaces
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run clean` - Clean all build artifacts and node_modules

### Backend

- `npm run dev --workspace=backend` - Start backend in development mode
- `npm run build --workspace=backend` - Build backend for production
- `npm run start --workspace=backend` - Start production backend
- `npm run lint --workspace=backend` - Lint backend code
- `npm run prisma:generate --workspace=backend` - Generate Prisma Client
- `npm run prisma:migrate --workspace=backend` - Run database migrations
- `npm run prisma:studio --workspace=backend` - Open Prisma Studio

### Frontend

- `npm run dev --workspace=frontend` - Start frontend dev server
- `npm run build --workspace=frontend` - Build frontend for production
- `npm run preview --workspace=frontend` - Preview production build
- `npm run lint --workspace=frontend` - Lint frontend code

## 🔍 Health Checks

All services include health checks:

- **PostgreSQL**: Checks if the database is ready to accept connections
- **Backend**: Checks if the API is responding and can connect to the database
- **Frontend**: Checks if the dev server is running

## 🐛 Troubleshooting

### Containers won't start

1. Check if ports 3000, 5173, or 5432 are already in use:
   ```bash
   lsof -i :3000
   lsof -i :5173
   lsof -i :5432
   ```

2. Stop conflicting services or change ports in `.env`

### Database connection issues

1. Ensure PostgreSQL container is healthy:
   ```bash
   docker compose ps
   ```

2. Check PostgreSQL logs:
   ```bash
   docker compose logs postgres
   ```

3. Verify DATABASE_URL in `.env` matches PostgreSQL credentials

### Frontend can't connect to backend

1. Check if backend is healthy:
   ```bash
   curl http://localhost:3000/health
   ```

2. Verify VITE_API_URL in `.env` points to the correct backend URL

### Hot reload not working

1. Ensure volume mounts are correctly configured in `docker-compose.yml`
2. Try rebuilding containers:
   ```bash
   docker compose up --build
   ```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
