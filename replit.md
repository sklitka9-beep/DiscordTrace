# Discord Network Scanner

## Overview

This is a full-stack web application that simulates a Discord IP scanner tool. The application allows users to input Discord usernames or IDs and displays mock network reconnaissance data including Discord profile information, IP geolocation, ISP details, and technical analysis. The project uses a modern React frontend with Express.js backend, styled with a dark hacker-themed interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent dark theme
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Comprehensive component library using Radix UI primitives
- **Build Tool**: Vite for fast development and optimized production builds

The frontend follows a component-based architecture with reusable UI components organized in a clear hierarchy. The design emphasizes a cybersecurity/hacker aesthetic with dark colors, monospace fonts, and terminal-like styling.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Data Storage**: In-memory storage with interface for future database integration
- **API Design**: RESTful endpoints with structured JSON responses
- **Mock Data Generation**: Sophisticated fake data generators for realistic demo experience
- **Development**: Hot reloading with Vite integration in development mode

The backend uses a simple but extensible architecture with clear separation between routes, storage, and business logic. All scan results are currently generated using mock data generators that create realistic-looking network information.

### Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Tables**: Users table for authentication and scan_results table for storing scan history
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations

The database is configured but not actively used in the current implementation, which relies on mock data generation.

### Component Structure
- **Search Interface**: Form component with validation and loading states
- **Results Display**: Modular cards showing different aspects of scan results
- **Loading States**: Animated scanning progress with realistic step progression
- **Error Handling**: Toast notifications for user feedback

## External Dependencies

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI components for accessibility and behavior
- **shadcn/ui**: Pre-built component library with consistent theming
- **Lucide React**: Icon library for UI elements

### Data and State Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Schema validation for type-safe data handling

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundling for production

### Database and ORM
- **Drizzle ORM**: Type-safe ORM for database operations
- **PostgreSQL**: Primary database (configured via Neon serverless)
- **connect-pg-simple**: PostgreSQL session store for Express

### Fonts and Assets
- **Google Fonts**: Inter for UI text, JetBrains Mono for code/terminal elements
- **Font Awesome**: Icon fonts for Discord, network, and technical symbols

The application is designed to be easily deployable on Replit with environment-based configuration for database connections and external API integrations.