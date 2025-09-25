# PM Internship Allocation Scheme - Frontend

A modern React frontend for the PM Internship Allocation Scheme built with Vite, Tailwind CSS, and React Router.

## Features

- **Authentication**: Student registration and login with JWT
- **Dashboard**: Overview of applications and statistics
- **Internship Management**: Browse and add internship opportunities
- **Profile Management**: Update skills and preferences
- **Admin Panel**: Run allocation algorithm and view results
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Layout.jsx     # Main layout with sidebar
├── contexts/          # React contexts
│   ├── AuthContext.jsx # Authentication state
│   └── APIContext.jsx  # API configuration
├── pages/             # Page components
│   ├── Login.jsx      # Student login
│   ├── Register.jsx   # Student registration
│   ├── Dashboard.jsx  # Main dashboard
│   ├── Internships.jsx # Internship management
│   ├── Profile.jsx    # Profile settings
│   └── Admin.jsx      # Admin panel
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## API Integration

The frontend connects to the FastAPI backend running on `http://127.0.0.1:8000`. The Vite dev server is configured to proxy API requests to the backend.

### Key Features

- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Route protection based on authentication status
- **Real-time Updates**: Automatic token refresh and error handling
- **Responsive UI**: Mobile-first design with Tailwind CSS

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

The frontend uses the following configuration:

- **API Base URL**: `/api` (proxied to backend)
- **Development Server**: `http://localhost:3000`
- **Backend Server**: `http://127.0.0.1:8000`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the PM Internship Allocation Scheme.