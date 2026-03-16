import { Task } from '@/interfaces/Task';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEdit,
  onDelete,
  onToggle,
}) => {
  const formattedDate = new Date(task.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 mb-3 transition-all duration-200 hover:shadow-lg border-l-4 ${
        task.completed
          ? 'border-l-green-500 bg-gray-50'
          : 'border-l-blue-500'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="mt-1 w-5 h-5 text-secondary rounded focus:ring-2 focus:ring-secondary cursor-pointer"
        />

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold mb-1 ${
              task.completed
                ? 'text-gray-500 line-through'
                : 'text-gray-800'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`text-sm mb-2 ${
                task.completed
                  ? 'text-gray-400 line-through'
                  : 'text-gray-600'
              }`}
            >
              {task.description}
            </p>
          )}
          <p className="text-xs text-gray-400">
            Last updated: {formattedDate}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="px-3 py-1 bg-primary hover:bg-blue-700 text-white text-sm font-medium rounded transition duration-200"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="px-3 py-1 bg-danger hover:bg-red-700 text-white text-sm font-medium rounded transition duration-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
