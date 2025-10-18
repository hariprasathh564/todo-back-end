import express from "express";
import Todo from "./models/Todo.js";

const app = express();
app.use(express.json());

// ➕ Create (POST /api/todos)
app.post("/todos", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const newTodo = await Todo.create({ title });
    res.status(201).json({ message: "Task added successfully!", todo: newTodo });
  } catch (error) {
    console.error("Error while creating todo:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 📖 Read all (GET /api/todos)
app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find({}, "id title completed");
    res.json({ todos });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// 📘 Read by ID (GET /api/todos/:id)
app.get("/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Task not found!" });
    res.json({ todo });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ✏️ Update (PUT /api/todos/:id)
app.put("/todos/:id", async (req, res) => {
  try {
    const { title, completed } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, completed, updatedAt: new Date() },
      { new: true }
    );
    if (!todo) return res.status(404).json({ message: "Task not found!" });
    res.json({ message: "Task updated successfully!", todo });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ❌ Delete (DELETE /api/todos/:id)
app.delete("/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: "Task not found!" });
    res.json({ message: "Task deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// 🚀 Start server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000/");
});
