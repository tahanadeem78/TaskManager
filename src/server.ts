import express, { Request, Response } from "express";
import prisma from "./lib/prisma";

// Create Express app
const app = express();
const PORT = 3000;

// Middleware to read JSON data from requests
app.use(express.json());


// Task interface (used for TypeScript typing)
interface Task {
    id: number;
    title: string;
    description: string;
    status: "todo" | "in-progress" | "done";
    dueDate?: string;
    createdAt: string;
    updatedAt: String;
}


// Simple route to check if server is running
app.get("/", (req: Request, res: Response) => {
    res.send("Task Manager API is running 🚀");
});


// GET all tasks from the database
app.get("/api/tasks", async (req, res) => {
    try {
        console.log("GET /api/tasks hit");

        const tasks = await prisma.task.findMany();

        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
});


// GET a single task by ID
app.get("/api/tasks/:id", async (req, res) => {
    try {
        const task = await prisma.task.findUnique({
            where: { id: Number(req.params.id) },
        });

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: "Something went wrong" });
    }
});


// POST create a new task
app.post("/api/tasks", async (req, res) => {
    const { title, description } = req.body;

    // Check if title is provided
    if (!title) {
        return res.status(400).json({ error: "Title required" });
    }

    try {
        const task = await prisma.task.create({
            data: {
                title,
                description: description || "",
            },
        });

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error creating task" });
    }
});


// PATCH update an existing task
app.patch("/api/tasks/:id", async (req, res) => {
    try {
        const task = await prisma.task.update({
            where: { id: Number(req.params.id) },
            data: req.body,
        });

        res.json(task);
    } catch {
        res.status(404).json({ error: "Task not found" });
    }
});


// DELETE remove a task from the database
app.delete("/api/tasks/:id", async (req, res) => {
    try {
        await prisma.task.delete({
            where: { id: Number(req.params.id) },
        });

        res.json({ message: "Task deleted" });
    } catch {
        res.status(404).json({ error: "Task not found" });
    }
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});