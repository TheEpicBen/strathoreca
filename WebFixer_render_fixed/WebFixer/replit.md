# Overview

Strathoreca is a full-stack web application for a Belgian consulting business specializing in bar and restaurant services. The application serves as a marketing website and lead generation platform, offering consultation services, training programs, and marketing support for hospitality businesses. Built with React and Express, it features a bilingual interface (French/English), contact forms, booking systems, and newsletter subscriptions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running in a Vite development environment
- **UI Library**: Comprehensive shadcn/ui component system built on Radix UI primitives
- **Styling**: Tailwind CSS with custom brand color scheme and CSS variables for theming
- **State Management**: React Context for language switching, React Hook Form for form handling
- **Data Fetching**: TanStack Query (React Query) for server state management and API interactions
- **Routing**: Wouter for lightweight client-side routing
- **Component Structure**: Modular component architecture with reusable UI components, business logic components (Hero, Services, About, Testimonials, Contact), and utility hooks

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for contact forms, bookings, and newsletter subscriptions
- **Request Handling**: JSON middleware for parsing request bodies, custom logging middleware for API monitoring
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Hot module replacement with Vite integration for seamless full-stack development

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Centralized schema definitions in shared directory with Zod validation
- **Development Storage**: In-memory storage implementation for development/testing (MemStorage class)
- **Connection**: Neon Database serverless PostgreSQL connection via connection pooling
- **Migration**: Drizzle Kit for database schema migrations and management

## Authentication and Authorization
- **Current State**: No authentication system implemented - operates as a public marketing website
- **Session Management**: Basic session infrastructure prepared with connect-pg-simple for future implementation
- **Security**: Standard Express security practices with CORS handling and input validation

## Form Handling and Validation
- **Validation**: Zod schema validation for all form inputs with shared validation rules
- **Forms**: React Hook Form with Zod resolvers for type-safe form handling
- **Data Models**: Contact forms, booking requests, and newsletter subscriptions with comprehensive field validation
- **User Experience**: Real-time form validation with toast notifications for user feedback

## Internationalization
- **Languages**: Bilingual support (French as primary, English as secondary)
- **Implementation**: React Context-based language switching with comprehensive translation objects
- **Content Management**: Centralized translation files with business-specific terminology
- **User Interface**: Language toggle in header with persistent language preference

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support
- **Connection Management**: Environment-based database URL configuration with connection validation

## Email Services
- **Nodemailer**: SMTP email sending for contact form notifications and business communications
- **Configuration**: SMTP server configuration via environment variables (Gmail/custom SMTP support)
- **Email Templates**: HTML email templates for contact notifications with customer information formatting

## UI and Design Dependencies
- **Radix UI**: Comprehensive primitive component library for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework with custom brand theming
- **shadcn/ui**: Pre-built component system with consistent design patterns
- **Lucide React**: Modern icon library for UI elements and visual indicators
- **Google Fonts**: Typography integration (Playfair Display, Inter, Geist Mono) for brand consistency

## Development and Build Tools
- **Vite**: Fast build tool and development server with React plugin support
- **TypeScript**: Type safety across full stack with shared type definitions
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration and autoprefixer

## Validation and Data Management
- **Zod**: Runtime type validation and schema definition for forms and API endpoints
- **TanStack Query**: Server state management with caching, synchronization, and error handling
- **React Hook Form**: Performant form library with validation integration

## Utility Libraries
- **date-fns**: Date manipulation and formatting utilities
- **clsx & tailwind-merge**: Conditional CSS class management and optimization
- **class-variance-authority**: Type-safe CSS variant management for component styling