# Overview

This is a full-stack web application built as an academic portfolio website for Dr. Rab Nawaz Jadoon, showcasing his research, publications, professional experience, and academic achievements. The application features a modern single-page design with smooth animations and responsive layout.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/UI components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Animations**: Framer Motion for smooth transitions and scroll-based animations
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express server
- **Language**: TypeScript with ES modules
- **Development Setup**: Hot module replacement via Vite integration in development
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage)
- **Session Management**: Prepared for PostgreSQL sessions via connect-pg-simple

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in shared directory for type safety across frontend/backend
- **Tables**:
  - `users`: User authentication with username/password
  - `publications`: Academic publications with metadata
  - `conferences`: Conference participation records
- **Migration**: Drizzle Kit for schema management

## Project Structure
- **Monorepo**: Shared types and schemas between client and server
- **Client**: React SPA served from `/client` directory
- **Server**: Express API server in `/server` directory  
- **Shared**: Common types, schemas, and validation logic

## Development Workflow
- **Hot Reload**: Vite dev server with Express middleware integration
- **Type Safety**: Full TypeScript coverage with path mapping
- **Build Process**: Separate client (Vite) and server (esbuild) builds
- **Error Handling**: Runtime error overlay in development

# External Dependencies

## Database & Storage
- **Neon Database**: Serverless PostgreSQL via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Session Store**: `connect-pg-simple` for PostgreSQL session management

## UI & Styling
- **Radix UI**: Comprehensive component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Modern icon library
- **Framer Motion**: Animation library for smooth transitions
- **Google Fonts**: Inter and Playfair Display typography

## Development Tools
- **Vite**: Fast build tool with HMR support
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Fast server bundling for production
- **Replit Integration**: Development environment with runtime error handling

## Form & Validation
- **React Hook Form**: Performant form handling
- **Zod**: Runtime type validation and schema definition
- **Hookform Resolvers**: Integration between React Hook Form and Zod

## Utilities
- **TanStack Query**: Server state management and caching
- **Class Variance Authority**: Type-safe utility class variants
- **Date-fns**: Date manipulation and formatting
- **Wouter**: Lightweight routing solution