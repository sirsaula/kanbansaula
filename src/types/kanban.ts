export interface Task {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Column {
  id: string;
  title: string;
  color: string;
}

export interface KanbanState {
  tasks: Task[];
  columns: Column[];
  history: string[];
}

export type KanbanAction =
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>> } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'MOVE_TASK'; payload: { taskId: string; fromColumnId: string; toColumnId: string } }
  | { type: 'REORDER_TASKS_IN_COLUMN'; payload: { columnId: string; taskId: string; toIndex: number } }
  | { type: 'ADD_HISTORY'; payload: string };
