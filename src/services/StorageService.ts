import { Task, TaskInput } from '@/interfaces/Task';

const STORAGE_KEY = 'tasks';

export const StorageService = {
  // Get all tasks from localStorage
  getTasks: (): Task[] => {
    try {
      const tasks = localStorage.getItem(STORAGE_KEY);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Error reading tasks from localStorage:', error);
      return [];
    }
  },

  // Save tasks to localStorage
  saveTasks: (tasks: Task[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  },

  // Add a new task
  addTask: (taskInput: TaskInput): Task => {
    const tasks = StorageService.getTasks();
    const newTask: Task = {
      ...taskInput,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    tasks.push(newTask);
    StorageService.saveTasks(tasks);
    return newTask;
  },

  // Update a task
  updateTask: (id: string, taskInput: TaskInput): Task | null => {
    const tasks = StorageService.getTasks();
    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) return null;
    
    const updatedTask: Task = {
      ...tasks[taskIndex],
      ...taskInput,
      id,
      updatedAt: new Date(),
    };
    
    tasks[taskIndex] = updatedTask;
    StorageService.saveTasks(tasks);
    return updatedTask;
  },

  // Delete a task
  deleteTask: (id: string): boolean => {
    const tasks = StorageService.getTasks();
    const filteredTasks = tasks.filter(task => task.id !== id);
    
    if (filteredTasks.length === tasks.length) return false;
    
    StorageService.saveTasks(filteredTasks);
    return true;
  },

  // Get a single task by ID
  getTaskById: (id: string): Task | undefined => {
    const tasks = StorageService.getTasks();
    return tasks.find(task => task.id === id);
  },
};
