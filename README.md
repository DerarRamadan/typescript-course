# TypeScript Todo App

A full-stack TypeScript Todo application demonstrating Vue.js frontend and Express.js backend integration with shared type definitions.

## Project Overview

This is a **Simple To-Do List** micro-project that showcases TypeScript features across a full-stack application:
- **Shared Interface**: Common `Todo` type definitions used by both frontend and backend
- **Static Typing**: Strongly typed API endpoints and Vue components
- **Utility Types**: Uses `Partial<Todo>` for update operations
- **Generics**: Generic `useApi` composable for type-safe API interactions

## Project Structure

```
typescript-vue-express-project/
├── types/                  # Shared TypeScript interfaces
│   └── todo.ts            # Todo interface and API types
├── backend/               # Express.js API server
│   ├── src/
│   │   ├── index.ts       # Main server with Todo CRUD endpoints
│   │   └── todoService.ts # In-memory Todo storage service
│   ├── package.json
│   └── tsconfig.json
├── frontend/              # Vue.js client application
│   ├── src/
│   │   ├── components/
│   │   │   └── TodoList.vue    # Main Todo list component
│   │   ├── composables/
│   │   │   └── useApi.ts       # Generic API composable
│   │   ├── App.vue
│   │   └── main.ts
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json           # Root package.json for scripts
└── README.md
```

## TypeScript Features Demonstrated

### 1. Shared Interface (`types/todo.ts`)
```typescript
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}
```

### 2. Express.js Backend - Static Typing & Utility Types
- **Static Typing**: Route handlers use `Todo` interface and typed request/response
- **Utility Types**: Update endpoint uses `Partial<Todo>` for flexible updates
- **Type Safety**: All API responses are strongly typed with `ApiResponse<T>`

### 3. Vue.js Frontend - Generics & Composables
- **Static Typing**: Refs and reactive data are strongly typed
- **Interfaces**: Components import and use the shared `Todo` interface
- **Generics**: `useApi<T>` composable provides reusable, type-safe API logic

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. **Install all dependencies:**
   ```bash
   # Root dependencies (concurrently)
   npm install
   
   # Backend dependencies
   npm --prefix backend install
   
   # Frontend dependencies  
   npm --prefix frontend install
   ```

## Development

### Start both frontend and backend:
```bash
npm run dev
```

### Start services individually:

**Backend only (runs on port 3001):**
```bash
npm run dev:backend
```

**Frontend only (runs on port 3000):**
```bash
npm run dev:frontend
```

## Todo API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get todo by ID
- `POST /api/todos` - Create new todo (requires `{ text: string }`)
- `PUT /api/todos/:id` - Update todo (accepts `{ text?: string, completed?: boolean }`)
- `DELETE /api/todos/:id` - Delete todo

## Application Features

### Backend Features
- **Express.js with TypeScript**
- **In-memory Todo storage** with pre-populated sample data
- **CRUD operations** with full type safety
- **Error handling** with typed API responses
- **CORS enabled** for frontend communication

### Frontend Features
- **Vue.js 3 with Composition API**
- **TypeScript support** throughout
- **Generic useApi composable** for type-safe API calls
- **Real-time Todo management** (add, toggle, delete)
- **Error handling and loading states**
- **Responsive design** with modern CSS

## Development URLs

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

## Usage

1. Start both servers using `npm run dev`
2. Open http://localhost:3000 in your browser
3. Use the Todo app to:
   - Add new todos by typing and pressing Enter or clicking "Add"
   - Toggle completion status by clicking the checkbox
   - Delete todos using the × button
   - See real-time updates with type-safe API communication

## Learning Objectives

This project demonstrates:
- **Type Safety**: How TypeScript prevents runtime errors
- **Code Reusability**: Shared types between frontend and backend
- **Modern Patterns**: Composition API, generics, and utility types
- **Full-Stack Integration**: Type-safe communication across the stack
