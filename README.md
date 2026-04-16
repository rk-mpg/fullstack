# Full-stack Monorepo (React + .NET 8)

This repository contains a full-stack monorepo with:

- `frontend/`: React + Vite + TypeScript application
- `backend/`: .NET 8 Clean Architecture Web API

## Project structure

```text
/
├─ frontend/        # React application (Vite + TS)
├─ backend/         # .NET 8 Web API (Clean Architecture)
│  ├─ Backend.sln
│  ├─ src/
│  │  ├─ Api
│  │  ├─ Application
│  │  ├─ Domain
│  │  └─ Infrastructure
│  └─ tests/
│     └─ UnitTests
├─ .gitignore
└─ README.md
```

## Backend overview

Tech and capabilities:

- .NET 8 / ASP.NET Core Web API
- Clean Architecture split into Domain, Application, Infrastructure, Api
- Entity Framework Core + SQL Server
- JWT authentication
- CRUD endpoints for `User`
- FluentValidation for request models
- Serilog structured logging
- Swagger/OpenAPI docs with Bearer auth support

### Backend API endpoints

- `POST /api/auth/login` - returns JWT token
- `GET /api/users` - list users (auth required)
- `GET /api/users/{id}` - get user by id (auth required)
- `POST /api/users` - create user (auth required)
- `PUT /api/users/{id}` - update user (auth required)
- `DELETE /api/users/{id}` - delete user (auth required)
- `GET /api/health` - health check

### Backend configuration

Configuration files:

- `backend/src/Api/appsettings.json`
- `backend/src/Api/appsettings.Development.json`

No production secrets are committed. Replace placeholders via environment variables or user secrets for real deployments.

### Run backend

From repository root:

```bash
export DOTNET_ROOT="$HOME/.dotnet"
export PATH="$HOME/.dotnet:$PATH"
dotnet restore backend/Backend.sln
dotnet run --project backend/src/Api/Api.csproj
```

API will start on the URL shown in console (typically `http://localhost:5264`).
Swagger UI:

- `http://localhost:5264/swagger`

## Frontend overview

Tech and capabilities:

- React (latest) + Vite + TypeScript
- React Router for navigation
- Axios for API calls
- Folder separation: `pages`, `components`, `services`, `types`
- UI for user list + create/edit/delete
- Login page that obtains JWT from backend and stores it for authorized API calls

### Frontend environment config

Copy and customize:

```bash
cp frontend/.env.example frontend/.env
```

`frontend/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5264/api
```

### Run frontend

```bash
cd frontend
npm install
npm run dev
```

Vite dev server typically runs at:

- `http://localhost:5173`

## Typical local workflow

1. Start backend.
2. Start frontend.
3. Open frontend in browser.
4. Sign in with credentials from backend app settings (development defaults are in `appsettings.Development.json`).
5. Manage users via UI.
