import { useState, useMemo } from 'react';
import { useKanban } from '../contexts/KanbanContext';
import { Column } from './Column';
import { AddTask } from './AddTask';
import { TaskHistory } from './TaskHistory';
import { SearchFilter } from './SearchFilter';

export function KanbanBoard() {
  const { state } = useKanban();
  const [searchFilter, setSearchFilter] = useState('');

  const filteredTasks = useMemo(() => {
    if (!searchFilter.trim()) {
      return state.tasks;
    }
    
    const filter = searchFilter.toLowerCase();
    return state.tasks.filter(task =>
      task.title.toLowerCase().includes(filter) ||
      (task.description && task.description.toLowerCase().includes(filter))
    );
  }, [state.tasks, searchFilter]);

  const tasksByColumn = useMemo(() => {
    const grouped: Record<string, typeof filteredTasks> = {};
    state.columns.forEach(column => {
      grouped[column.id] = filteredTasks.filter(task => task.columnId === column.id);
    });
    return grouped;
  }, [filteredTasks, state.columns]);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Kanban Board</h1>
          <p className="text-gray-600">Organize your tasks with drag and drop</p>
        </header>

        <SearchFilter onFilterChange={setSearchFilter} />
        
        <TaskHistory />

        <div className="mb-6">
          <AddTask />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {state.columns.map(column => (
            <Column
              key={column.id}
              column={column}
              tasks={tasksByColumn[column.id] || []}
            />
          ))}
        </div>

        {searchFilter && filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tasks found matching "{searchFilter}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
