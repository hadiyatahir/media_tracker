# Media Tracker - Full Stack Application

A modern, beautifully designed media tracking application built with React, Vite, TypeScript, Tailwind CSS, and NestJS. Track your favorite books and movies with a polished, portfolio-ready interface.

## 🚀 Features

### Authentication
- User signup with email and password
- User login with JWT tokens
- Guest session support for instant access
- Automatic JWT attachment to API requests
- Protected routes and role-based access control
- Secure token storage in localStorage

### Media Management
- **Create**: Add new books or movies with title, creator, genre, status, rating, and notes
- **Read**: Browse your collection with filtering and search
- **Update**: Edit media entries with live form handling
- **Delete**: Remove entries with confirmation modal
- **Search**: Real-time filtering by title or creator
- **Filter**: Filter by media type (Book/Movie) and status (Planned/In Progress/Completed)
- **Dashboard**: View stats and recent entries at a glance

### UI/UX
- Modern glassmorphism design with gradients
- Smooth animations and page transitions
- Responsive mobile-first layout
- Beautiful card-based collection interface
- Dedicated navbar, sidebar, and footer
- Loading states and empty states
- Confirmation modals for destructive actions
- Real-time form validation

## 🛠 Tech Stack

### Backend
- **Framework**: NestJS 11
- **Database**: MariaDB (via Prisma ORM)
- **Authentication**: JWT + Passport
- **Validation**: class-validator
- **API Docs**: Swagger/OpenAPI

### Frontend
- **Library**: React 19
- **Build Tool**: Vite 8
- **Language**: TypeScript 6
- **Styling**: Tailwind CSS 4
- **Routing**: React Router 7
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Package Manager**: Yarn 1.22

## 🚀 Getting Started

### Prerequisites
- Node.js 24+
- Yarn 1.22+ (frontend)
- npm (backend)
- MariaDB (running locally or via Docker)

### Installation

#### Backend
```bash
cd backend
npm install
npm run start:dev
```

Backend runs on `http://localhost:3000`
API docs available at `http://localhost:3000/api`

#### Frontend
```bash
cd frontend
yarn install
yarn dev --host 0.0.0.0
```

Frontend runs on `http://localhost:5173`

## 📁 Project Structure

```
media-tracker/
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── auth/           # Authentication & JWT
│   │   ├── media/          # Media CRUD operations
│   │   ├── users/          # User management
│   │   └── prisma/         # Database layer
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── package.json
│
└── frontend/                # React + Vite
    ├── src/
    │   ├── components/
    │   │   ├── layout/     # Navbar, Sidebar, Footer
    │   │   ├── media/      # MediaForm, MediaCard, MediaGrid
    │   │   └── ui/         # Reusable UI components
    │   ├── context/        # Auth state management
    │   ├── pages/          # Page components
    │   ├── services/       # API calls
    │   ├── types/          # TypeScript types
    │   └── layouts/        # Layout wrappers
    ├── package.json        # Yarn packages
    └── vite.config.ts
```

## 🔐 Authentication Flow

1. **Landing Page** → Browse unauthenticated
2. **Sign Up** → Create account with email/password
3. **Log In** → Authenticate with JWT
4. **Guest Mode** → Access without registration
5. **Protected Routes** → Dashboard, Media, Forms
6. **JWT Persistence** → Stored in localStorage
7. **Auto Attach** → Token sent with all API requests
8. **Token Refresh** → Automatic on 401 errors

## 📊 API Endpoints

### Auth
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login
- `POST /auth/guest` - Create guest session

### Media (Protected)
- `GET /media` - Get user's media
- `POST /media` - Create media
- `GET /media/:id` - Get specific media
- `PATCH /media/:id` - Update media
- `DELETE /media/:id` - Delete media

## 🎨 Design Highlights

- **Glassmorphism**: Semi-transparent cards with blur effects
- **Gradients**: Smooth color transitions on hero sections
- **Icons**: Lucide React icons throughout
- **Animations**: Framer Motion page transitions
- **Dark Theme**: Slate-950 background with fuchsia accents
- **Responsive**: Mobile-first approach
- **Accessibility**: Semantic HTML, proper contrast ratios

## 🧪 Build & Test

```bash
# Frontend
yarn build       # Production build
yarn preview     # Preview production

# Backend
npm run build    # Production build
npm run test     # Run tests
```

## ✅ Status

**Production Ready**: All screens connected, all API endpoints integrated, builds pass TypeScript checks, responsive design verified.
