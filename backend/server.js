const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const TASKS_FILE = path.join(__dirname, "tasks.json");

// ---------- Middleware ----------
app.use(cors());
app.use(express.json());

// ---------- Helpers ----------
function readTasks() {
  try {
    const data = fs.readFileSync(TASKS_FILE, "utf-8");
    return JSON.parse(data || "[]");
  } catch (err) {
    console.error("Error reading tasks.json:", err.message);
    return [];
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf-8");
}

function generateId() {
  return Date.now().toString();
}

// ---------- Routes ----------

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running" });
});

// GET /tasks - Get all tasks
app.get("/tasks", (req, res) => {
  const tasks = readTasks();
  res.status(200).json(tasks);
});

// GET /tasks/:id - Get a single task (helper for editing)
app.get("/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.status(200).json(task);
});

// POST /tasks - Add a new task
app.post("/tasks", (req, res) => {
  const { title, description, completed, priority, dueDate } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title is required" });
  }

  const tasks = readTasks();
  const newTask = {
    id: generateId(),
    title: title.trim(),
    description: description ? description.trim() : "",
    completed: completed || false,
    priority: priority || "Medium",
    dueDate: dueDate || null,
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
});

// PUT /tasks/:id - Edit a task
app.put("/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, completed, priority, dueDate } = req.body;

  tasks[index] = {
    ...tasks[index],
    title: title !== undefined ? title : tasks[index].title,
    description: description !== undefined ? description : tasks[index].description,
    completed: completed !== undefined ? completed : tasks[index].completed,
    priority: priority !== undefined ? priority : tasks[index].priority,
    dueDate: dueDate !== undefined ? dueDate : tasks[index].dueDate,
  };

  writeTasks(tasks);
  res.status(200).json(tasks[index]);
});

// DELETE /tasks/:id - Delete a task
app.delete("/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const deletedTask = tasks.splice(index, 1);
  writeTasks(tasks);

  res.status(200).json({ message: "Task deleted", task: deletedTask[0] });
});

// ---------- 404 handler ----------
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ---------- Start server ----------
app.listen(PORT, () => {
  console.log(`✅ Task Manager API running on http://localhost:${PORT}`);
});
