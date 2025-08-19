import React from 'react';
import type{ Column as ColumnType, Task } from '../types/kanban';
import { Task as TaskComponent } from './Task';
import { useKanban } from '../contexts/KanbanContext';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
}

export function Column({ column, tasks }: ColumnProps) {
  const { dispatch } = useKanban();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-gray-50');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('bg-gray-50');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-gray-50');
    
    const taskId = e.dataTransfer.getData('text/plain');
    const fromColumnId = e.dataTransfer.getData('column-id');
    
    if (taskId && fromColumnId !== column.id) {
      dispatch({
        type: 'MOVE_TASK',
        payload: {
          taskId,
          fromColumnId,
          toColumnId: column.id
        }
      });
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string, columnId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.setData('column-id', columnId);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="flex-1 min-w-0">
      <div className="bg-gray-100 rounded-lg p-4 h-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-lg font-semibold text-white px-3 py-1 rounded-full ${column.color}`}>
            {column.title}
          </h2>
          <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm font-medium">
            {tasks.length}
          </span>
        </div>
        
        <div
          className="min-h-[400px] transition-colors duration-200"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {tasks.map((task, index) => (
            <div
              key={task.id}
              onDragStart={(e) => handleDragStart(e, task.id, task.columnId)}
            >
              <TaskComponent task={task} index={index} />
            </div>
          ))}
          
          {tasks.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <p className="text-sm">No tasks yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
