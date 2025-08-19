import { useKanban } from '../contexts/KanbanContext';

export function TaskHistory() {
  const { state } = useKanban();

  if (state.history.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Activity</h3>
      <div className="space-y-2">
        {state.history.map((action, index) => (
          <div key={index} className="flex items-center text-sm text-gray-600">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
            <span>{action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
