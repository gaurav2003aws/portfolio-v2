# Overview

This is a static portfolio website for Gaurav Kumar, a Cloud & Cybersecurity Enthusiast. The application features an AI neural network animated background with pulsing neurons and connecting lines, creating a modern tech aesthetic. Built as a React-based frontend showcasing professional experience, skills, projects, and certifications with smooth animations and fully responsive design. The backend uses Express.js with a PostgreSQL database setup via Drizzle ORM, though the current implementation is primarily frontend-focused with minimal backend functionality.

# Recent Changes (January 2025)

- **Resume Integration**: Added actual PDF resume file for download functionality
- **Background Animation**: Replaced cloud animation with AI neural network background featuring animated neurons and connections
- **Navigation Update**: Removed mobile hamburger menu, implemented horizontal navigation bar for desktop with responsive mobile fallback
- **Social Media Links**: Updated all social media URLs to authentic profiles (GitHub, LinkedIn, Instagram)
- **Theme Support**: Neural network background adapts to light/dark theme switching

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using functional components and hooks
- **Styling**: Tailwind CSS with shadcn/ui components for consistent design system
- **UI Components**: Radix UI primitives for accessibility and Bootstrap 5 for layout
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context for theme management, TanStack Query for server state
- **Animations**: AOS (Animate On Scroll) library for scroll-triggered animations
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Server**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Development**: Hot module replacement via Vite in development mode
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple
- **API Structure**: RESTful endpoints with `/api` prefix (currently minimal implementation)

## Theme System
- **Theme Toggle**: Light/dark mode with CSS custom properties
- **Persistence**: Theme preferences stored in localStorage
- **Context**: React Context provider for global theme state management

## Component Structure
- **Section-based Layout**: Modular components for each portfolio section (Hero, About, Skills, Experience, Projects, Certifications, Education, Contact, Footer)
- **Responsive Design**: Mobile-first approach with Bootstrap grid system
- **Animated Background**: CSS-based cloud animations
- **Form Handling**: React Hook Form with validation for contact forms

## Data Management
- **Schema**: User table with basic authentication fields using Drizzle ORM
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Query Client**: TanStack Query configured for API state management with infinite stale time

## Development Workflow
- **TypeScript**: Strict configuration with path mapping for clean imports
- **ESM**: Full ES module support throughout the stack
- **Build Process**: Separate client and server builds with esbuild for server bundling

# External Dependencies

## Core Libraries
- **@neondatabase/serverless**: Neon database driver for PostgreSQL connectivity
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router

## UI and Styling
- **@radix-ui/***: Comprehensive primitive components for accessibility
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **Bootstrap 5**: CSS framework loaded via CDN

## Development Tools
- **vite**: Build tool and development server
- **tsx**: TypeScript execution for Node.js
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

## External Services
- **FontAwesome**: Icon library loaded via CDN
- **Google Fonts**: Typography (Inter, Source Sans Pro, JetBrains Mono)
- **AOS Library**: Scroll animation library loaded via CDN
- **Bootstrap JS**: Interactive components loaded via CDN

## Database and Session Management
- **PostgreSQL**: Primary database (configured for Neon serverless)
- **connect-pg-simple**: PostgreSQL session store for Express sessions