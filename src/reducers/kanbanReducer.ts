import type { KanbanState, KanbanAction, Task } from '../types/kanban';

export const initialState: KanbanState = {
  tasks: [],
  columns: [
    { id: 'todo',        title: 'To Do',       color: 'bg-blue-500' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-yellow-500' },
    { id: 'done',        title: 'Done',        color: 'bg-green-500' }
  ],
  history: []
};

export function kanbanReducer(state: KanbanState, action: KanbanAction): KanbanState {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask: Task = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
        history: [`Added task: ${newTask.title}`].concat(state.history.slice(0, 4)),
      };
    }

    case 'UPDATE_TASK': {
      const updatedTasks = state.tasks.map(t =>
        t.id === action.payload.id ? { ...t, ...action.payload.updates, updatedAt: new Date() } : t
      );
      const title = state.tasks.find(t => t.id === action.payload.id)?.title ?? 'Task';
      return {
        ...state,
        tasks: updatedTasks,
        history: [`Updated task: ${title}`].concat(state.history.slice(0, 4)),
      };
    }

    case 'DELETE_TASK': {
      const toDelete = state.tasks.find(t => t.id === action.payload.id);
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload.id),
        history: [`Deleted task: ${toDelete?.title ?? 'Task'}`].concat(state.history.slice(0, 4)),
      };
    }

    case 'MOVE_TASK': {
      const updatedTasks = state.tasks.map(t =>
        t.id === action.payload.taskId
          ? { ...t, columnId: action.payload.toColumnId, updatedAt: new Date() }
          : t
      );
      const moved = state.tasks.find(t => t.id === action.payload.taskId);
      return {
        ...state,
        tasks: updatedTasks,
        history: [`Moved task: ${moved?.title ?? 'Task'}`].concat(state.history.slice(0, 4)),
      };
    }

  
    case 'REORDER_TASKS_IN_COLUMN': {
      const { columnId, taskId, toIndex } = action.payload;

     
      const idsInColumn = state.tasks
        .filter(t => t.columnId === columnId)
        .map(t => t.id);

      const fromIndex = idsInColumn.indexOf(taskId);
      if (fromIndex === -1) return state;

      const target = Math.max(0, Math.min(toIndex, idsInColumn.length - 1));

      const newIds = [...idsInColumn];
      const [movedId] = newIds.splice(fromIndex, 1);
      newIds.splice(target, 0, movedId);

      
      const orderedColumnTasks = state.tasks
        .filter(t => t.columnId === columnId)
        .sort((a, b) => newIds.indexOf(a.id) - newIds.indexOf(b.id));

      let colPtr = 0;
      const rebuilt = state.tasks.map(t => {
        if (t.columnId !== columnId) return t;
        const next = orderedColumnTasks[colPtr++];
        return { ...next, updatedAt: new Date() };
      });

      const moved = state.tasks.find(t => t.id === taskId);
      return {
        ...state,
        tasks: rebuilt,
        history: [`Reordered task: ${moved?.title ?? 'Task'}`].concat(state.history.slice(0, 4)),
      };
    }

    case 'ADD_HISTORY': {
      return {
        ...state,
        history: [action.payload].concat(state.history.slice(0, 4)),
      };
    }

    default:
      return state;
  }
}
