// Task model - represents the shape of a Task object used across the app

export const PRIORITIES = ["Low", "Medium", "High"];
export const STATUS_FILTERS = ["All", "Active", "Completed"];
export const SORT_OPTIONS = ["Newest", "Priority", "Due date", "Alphabetical"];

export const emptyTask = {
  id: null,
  title: "",
  description: "",
  completed: false,
  priority: "Medium",
  dueDate: "",
};

export class Task {
  constructor({ id, title, description, completed, priority, dueDate }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed || false;
    this.priority = priority || "Medium";
    this.dueDate = dueDate || null;
  }
}

export function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(task.dueDate) < today;
}

export default Task;
