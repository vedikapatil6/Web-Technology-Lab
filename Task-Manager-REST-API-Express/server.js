const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let tasks = [];
let nextTaskId = 1;

app.get("/api/tasks", (req, res) => {
  res.json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

app.post("/api/tasks", (req, res) => {
  const { title, description = "" } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Task title is required."
    });
  }

  const newTask = {
    id: nextTaskId++,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  return res.status(201).json({
    success: true,
    message: "Task added successfully.",
    data: newTask
  });
});

app.patch("/api/tasks/:id/status", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  if (!["pending", "completed"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be either 'pending' or 'completed'."
    });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found."
    });
  }

  task.status = status;
  return res.json({
    success: true,
    message: "Task status updated successfully.",
    data: task
  });
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const taskIndex = tasks.findIndex((item) => item.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found."
    });
  }

  if (tasks[taskIndex].status !== "completed") {
    return res.status(400).json({
      success: false,
      message: "Only completed tasks can be deleted."
    });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);
  return res.json({
    success: true,
    message: "Task deleted successfully.",
    data: deletedTask
  });
});

app.listen(PORT, () => {
  console.log(`Task Manager server running on http://localhost:${PORT}`);
});
