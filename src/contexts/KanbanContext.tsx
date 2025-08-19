import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { kanbanReducer, initialState } from '../reducers/kanbanReducer';
import type { KanbanState, KanbanAction, Task } from '../types/kanban';

interface KanbanContextType {
  state: KanbanState;
  dispatch: React.Dispatch<KanbanAction>;
}

const KanbanContext = createContext<KanbanContextType | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export function useKanban() {
  const context = useContext(KanbanContext);
  if (context === undefined) {
    throw new Error('useKanban must be used within a KanbanProvider');
  }
  return context;
}

export function KanbanProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(kanbanReducer, initialState, () => {
    // Load from localStorage on initialization
    const saved = localStorage.getItem('kanban-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert date strings back to Date objects
        return {
          ...parsed,
          tasks: parsed.tasks.map((task: Task) => ({
            ...task,
            createdAt: new Date(task.createdAt),
            updatedAt: new Date(task.updatedAt)
          }))
        };
      } catch (error) {
        console.error('Failed to parse saved state:', error);
        return initialState;
      }
    }
    return initialState;
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('kanban-state', JSON.stringify(state));
  }, [state]);

  return (
    <KanbanContext.Provider value={{ state, dispatch }}>
      {children}
    </KanbanContext.Provider>
  );
}
