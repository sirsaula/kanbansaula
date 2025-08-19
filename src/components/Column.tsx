import React, { useRef } from 'react';
import type { Column as ColumnType, Task } from '../types/kanban';
import { Task as TaskComponent } from './Task';
import { useKanban } from '../contexts/KanbanContext';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
}

export function Column({ column, tasks }: ColumnProps) {
  const { dispatch } = useKanban();
  const listRef = useRef<HTMLDivElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    // Allow dropping
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();

    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;

    const fromColumnId = e.dataTransfer.getData('column-id');
    const toColumnId = column.id;

    // If dropping into a different column
    if (fromColumnId && fromColumnId !== toColumnId) {
      dispatch({
        type: 'MOVE_TASK',
        payload: { taskId, fromColumnId, toColumnId }
      });
      return;
    }

    // Reordering within the same column
    if (fromColumnId === toColumnId) {
      const container = listRef.current;
      if (!container) return;

      const toIndex = getDropIndex(container, e.clientY);
      dispatch({
        type: 'REORDER_TASKS_IN_COLUMN',
        payload: { columnId: toColumnId, taskId, toIndex }
      });
    }
  };

  const onTaskDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.setData('column-id', column.id);
    e.dataTransfer.effectAllowed = 'move';
  };


  function getDropIndex(container: HTMLElement, clientY: number) {
    const items = Array.from(
      container.querySelectorAll<HTMLElement>('[data-task-id]')
    );
    if (items.length === 0) return 0;

    // Default to end of list
    let idx = items.length;

    for (let i = 0; i < items.length; i++) {
      const rect = items[i].getBoundingClientRect();
      const mid = rect.top + rect.height / 2;
      if (clientY < mid) {
        idx = i;
        break;
      }
    }
    return idx;
  }

  return (
    <div className="rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className={`inline-block h-2.5 w-2.5 rounded-full ${column.color}`} />
          <h3 className="font-medium text-gray-800">{column.title}</h3>
          <span className="ml-2 text-xs text-gray-500">{tasks.length}</span>
        </div>
      </div>

      <div
        className="p-3 min-h-[160px]"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div ref={listRef} className="space-y-3">
          {tasks.map((task, index) => (
            <div
              key={task.id}
              data-task-id={task.id}
              draggable
              onDragStart={(e) => onTaskDragStart(e, task.id)}
              className="cursor-move"
            >
              <TaskComponent task={task} index={index} />
            </div>
          ))}

          {tasks.length === 0 && (
            <div className="py-8 text-center text-sm text-gray-500">
              No tasks yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
