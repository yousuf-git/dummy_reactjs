<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# ProductHub - React.js Application

This is a production-ready React.js 18 application built with modern tooling and best practices.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Query (@tanstack/react-query), React Context
- **Forms**: React Hook Form with Yup validation
- **HTTP Client**: Axios with interceptors
- **Notifications**: React Hot Toast
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with custom components

## Project Structure
- `src/components/` - Reusable UI components, forms, and layout components
- `src/pages/` - Page components organized by feature
- `src/services/` - API service layer with axios configuration
- `src/hooks/` - Custom React hooks for data fetching and state management
- `src/context/` - React context providers for global state
- `src/utils/` - Utility functions and helpers

## API Endpoints Covered
- User authentication (register, login, profile management)
- Product CRUD operations with filtering, sorting, and pagination
- Admin panel for user and product management
- Health check endpoint

## Key Features
- **Authentication**: JWT-based auth with protected routes
- **Product Management**: Full CRUD with advanced filtering
- **Admin Panel**: User management and system administration
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Form Validation**: Comprehensive validation with Yup schemas
- **Error Handling**: Centralized error handling with toast notifications
- **Loading States**: Proper loading and error states throughout the app

## Code Style Guidelines
- Use functional components with hooks
- Implement proper error boundaries and loading states
- Follow React Query patterns for data fetching
- Use Tailwind CSS utility classes with custom component classes
- Implement proper TypeScript-like prop validation where needed
- Follow REST API naming conventions