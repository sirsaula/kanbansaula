import type { KanbanState, KanbanAction } from '../types/kanban';

export const initialState: KanbanState = {
  tasks: [],
  columns: [
    { id: 'todo', title: 'To Do', color: 'bg-blue-500' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-yellow-500' },
    { id: 'done', title: 'Done', color: 'bg-green-500' }
  ],
  history: []
};

export function kanbanReducer(state: KanbanState, action: KanbanAction): KanbanState {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        updatedAt: new Date()
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
        history: [`Added task: ${newTask.title}`].concat(state.history.slice(0, 4))
      };
    }

    case 'UPDATE_TASK': {
      const updatedTasks = state.tasks.map(task =>
        task.id === action.payload.id
          ? { ...task, ...action.payload.updates, updatedAt: new Date() }
          : task
      );
      return {
        ...state,
        tasks: updatedTasks,
        history: [`Updated task: ${action.payload.updates.title || 'Task'}`].concat(state.history.slice(0, 4))
      };
    }

    case 'DELETE_TASK': {
      const taskToDelete = state.tasks.find(task => task.id === action.payload.id);
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload.id),
        history: [`Deleted task: ${taskToDelete?.title || 'Task'}`].concat(state.history.slice(0, 4))
      };
    }

    case 'MOVE_TASK': {
      const updatedTasks = state.tasks.map(task =>
        task.id === action.payload.taskId
          ? { ...task, columnId: action.payload.toColumnId, updatedAt: new Date() }
          : task
      );
      const movedTask = state.tasks.find(task => task.id === action.payload.taskId);
      return {
        ...state,
        tasks: updatedTasks,
        history: [`Moved task: ${movedTask?.title || 'Task'}`].concat(state.history.slice(0, 4))
      };
    }

    case 'ADD_HISTORY': {
      return {
        ...state,
        history: [action.payload].concat(state.history.slice(0, 4))
      };
    }

    default:
      return state;
  }
}
