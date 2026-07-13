# Media Tracker - Full Stack Application



Media Tracker is a full-stack web application that helps users organize and manage the books and movies they want to watch or read. Users can create a personal library, track their progress, rate completed media, and keep notes—all through a clean and intuitive interface.

The application supports secure user authentication with login, signup, and guest access, allowing users to explore the platform before creating an account. It is designed with a modern, responsive frontend and a scalable backend architecture.

## Features

- User Authentication (Signup, Login & Guest Mode)
- Track Books and Movies
- Add New Media
- Edit Existing Entries
- Delete Media
- Rate Completed Media
- Search and Filter Media
- Dashboard with Media Statistics
- Responsive Design for Desktop and Mobile


## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- React Router
- Axios
- Tailwind CSS

### Backend
- NestJS
- Prisma ORM
- MySQL
- JWT Authentication
- Swagger API Documentation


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



**Production Ready**: All screens connected, all API endpoints integrated, builds pass TypeScript checks, responsive design verified.
