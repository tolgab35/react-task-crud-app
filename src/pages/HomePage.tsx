import { useState, useEffect } from "react";
import { Task, TaskInput } from "@/interfaces/Task";
import { StorageService } from "@/services/StorageService";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { FilterBar } from "@/components/FilterBar";

export const HomePage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = StorageService.getTasks();
    setTasks(savedTasks);
  }, []);

  // Handle adding a new task
  const handleAddTask = (taskInput: TaskInput) => {
    const newTask = StorageService.addTask(taskInput);
    setTasks([...tasks, newTask]);
    setEditingTask(null);
  };

  // Handle updating a task
  const handleUpdateTask = (taskInput: TaskInput) => {
    if (!editingTask) return;

    const updatedTask = StorageService.updateTask(editingTask.id, taskInput);
    if (updatedTask) {
      setTasks(
        tasks.map((task) => (task.id === editingTask.id ? updatedTask : task)),
      );
      setEditingTask(null);
    }
  };

  // Handle deleting a task
  const handleDeleteTask = (id: string) => {
    const success = StorageService.deleteTask(id);
    if (success) {
      setTasks(tasks.filter((task) => task.id !== id));
      if (editingTask?.id === id) {
        setEditingTask(null);
      }
    }
  };

  // Handle toggling task completion status
  const handleToggleTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const updatedTask = StorageService.updateTask(id, {
      title: task.title,
      description: task.description,
      completed: !task.completed,
    });

    if (updatedTask) {
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
    }
  };

  // Handle editing a task
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  // Handle canceling edit
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Calculate task statistics
  const taskStats = {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  const onSubmit = editingTask ? handleUpdateTask : handleAddTask;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Task Manager
          </h1>
          <p className="text-gray-600">
            Stay organized and keep track of your tasks
          </p>
        </div>

        {/* Task Form */}
        <TaskForm
          onSubmit={onSubmit}
          initialTask={editingTask ?? undefined}
          isEditing={!!editingTask}
        />

        {/* Cancel Edit Button */}
        {editingTask && (
          <button
            onClick={handleCancelEdit}
            className="mb-6 w-full px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-lg transition duration-200"
          >
            Cancel Editing
          </button>
        )}

        {/* Filter Bar */}
        {tasks.length > 0 && (
          <FilterBar
            activeFilter={filter}
            onFilterChange={setFilter}
            taskStats={taskStats}
          />
        )}

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onToggle={handleToggleTask}
          filter={filter}
        />

        {/* Footer */}
        {tasks.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>
              You have {taskStats.active} active task
              {taskStats.active !== 1 ? "s" : ""} and {taskStats.completed}{" "}
              completed task{taskStats.completed !== 1 ? "s" : ""}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
