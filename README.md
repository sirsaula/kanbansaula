# Kanban Board Application

A modern, responsive Kanban board built with React, TypeScript, Vite, and Tailwind CSS.

## ✨ Features

### Core Functionality
- **3-Column Layout**: To Do, In Progress, Done
- **Task Management**: Add, edit, and delete tasks
- **Drag & Drop**: Move tasks between columns with smooth animations
- **Inline Editing**: Click on task titles to edit them
- **Persistent Storage**: All changes saved to localStorage automatically

### Stretch Goals (Implemented)
- **Search & Filter**: Find tasks by title or description
- **Task History**: View last 5 actions performed
- **Auto-focus**: New task input automatically focuses
- **Mobile Responsive**: Works great on all device sizes

## 🚀 Tech Stack

- **React 19.1.1** - Latest React with concurrent features
- **TypeScript 5.8.3** - Type-safe development
- **Vite 7.1.2** - Fast build tool and dev server
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **React Context + useReducer** - State management
- **Local Storage** - Data persistence

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 22+ 
- Yarn or npm

### Quick Start
```bash
# Clone or navigate to project directory
cd kanban-react

# Install dependencies
yarn install

# Start development server
yarn dev

# The app will open at http://localhost:5000
```

### Available Scripts
```bash
# Development
yarn dev          # Start dev server on port 5000

# Production
yarn build        # Build for production
yarn preview      # Preview production build

# Code Quality
yarn lint         # Run ESLint
```

## 🏗️ Architecture Notes

### State Management
- **React Context + useReducer**: Centralized state management
- **Local Storage Persistence**: Automatic saving of all changes
- **Immutable Updates**: Pure reducer functions for predictable state changes

### Component Structure
- **Container Pattern**: KanbanBoard orchestrates all components
- **Presentational Components**: Task, Column, AddTask are pure UI components
- **Custom Hooks**: useKanban provides state access throughout the app

### Data Flow
```
User Action → Component → useKanban → Context → Reducer → State Update → UI Re-render
```

### Performance Optimizations
- **useMemo**: Prevents unnecessary re-computations
- **Component Memoization**: Optimized re-rendering
- **Efficient Filtering**: Search and column grouping optimized

## ⏱️ Time Spent

- **Project Setup & Architecture**: 20 minutes
- **Core Components Development**: 1 hour 15 minutes
- **State Management & Context**: 45 minutes
- **Drag & Drop Implementation**: 1 hour
- **Styling & Responsiveness**: 30 minutes
- **Testing & Refinement**: 20 minutes
- **Bug Fixes & Polish**: 20 minutes

**Total Development Time**: ~4 hours 10 minutes

## 🔧 Shortcuts Taken

### Development Speed Optimizations
- **Inline Editing**: Simple click-to-edit instead of modal dialogs
- **Basic Confirmation**: Using `confirm()` instead of custom modal for delete
- **Local Storage**: Chose localStorage over IndexedDB for simplicity
- **CSS Framework**: Used Tailwind instead of custom CSS for rapid styling

### Feature Simplifications
- **Task Priority**: No priority levels implemented
- **Due Dates**: No date/time functionality
- **User Management**: Single-user application
- **Real-time Sync**: No backend integration or WebSocket support

### Technical Trade-offs
- **State Persistence**: localStorage only (no offline/online sync)
- **Error Handling**: Basic error handling without retry mechanisms
- **Accessibility**: Basic ARIA support, could be enhanced
- **Testing**: No unit tests included (focus on working application)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── AddTask.tsx     # Task creation form
│   ├── Column.tsx      # Column display and drop zone
│   ├── KanbanBoard.tsx # Main board component
│   ├── SearchFilter.tsx # Search functionality
│   └── Task.tsx        # Individual task component
├── contexts/            # React context
│   └── KanbanContext.tsx # State management
├── reducers/            # State reducers
│   └── kanbanReducer.ts # State logic
├── types/               # TypeScript types
│   └── kanban.ts       # Data structures
└── App.tsx             # Main application
```

## 🎯 Usage

1. **Add Tasks**: Click the "Add New Task" button to create new tasks
2. **Edit Tasks**: Click on any task title to edit inline
3. **Move Tasks**: Drag and drop tasks between columns
4. **Delete Tasks**: Click the × button on any task
5. **Search**: Use the search bar to filter tasks
6. **View History**: See recent actions below the search bar

## 🔧 Customization

- **Columns**: Modify the `initialState` in `kanbanReducer.ts`
- **Styling**: Customize with Tailwind CSS classes
- **Data Persistence**: Change localStorage to IndexedDB or API calls
- **Themes**: Add dark mode or custom color schemes

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (3-column layout)
- Tablet (2-column layout)
- Mobile (1-column layout)

## 🚀 Performance Features

- **Memoized Components**: Prevents unnecessary re-renders
- **Efficient State Updates**: Optimized reducer patterns
- **Lazy Loading**: Components load only when needed
- **Smooth Animations**: CSS transitions for better UX

## 🚧 Future Enhancements

- **Backend Integration**: API endpoints for data persistence
- **User Authentication**: Multi-user support
- **Advanced Features**: Task priorities, due dates, labels
- **Real-time Collaboration**: WebSocket support for team usage
- **Offline Support**: Service worker for offline functionality
- **Unit Tests**: Comprehensive testing suite

## 📝 License

MIT License - feel free to use this project for learning and development!
