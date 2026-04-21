import { Request, Response } from "express";
import prisma from "../lib/prisma";

// Get all tasks from the database
export const getAllTasks = async (req: Request, res: Response) => {
    try {
        // Fetch all tasks and include related user data
        const tasks = await prisma.task.findMany({
            include: {
                user: true,
            },
        });

        // Send tasks as JSON response
        res.json(tasks);
    } catch (error) {
        console.error(error);

        // Return server error if something goes wrong
        res.status(500).json({ error: "Something went wrong" });
    }
};

// Get a single task by its ID
export const getTaskById = async (req: Request, res: Response) => {
    try {
        // Find task using ID from request parameters
        const task = await prisma.task.findUnique({
            where: { id: Number(req.params.id) },
            include: {
                user: true,
            },
        });

        // If task is not found, return 404 error
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        // Send the found task
        res.json(task);
    } catch (error) {
        // Handle unexpected errors
        res.status(500).json({ error: "Something went wrong" });
    }
};

// Create a new task
export const createTask = async (req: Request, res: Response) => {
    let { title, description, dueDate, status } = req.body;

// Sanitise
    title = title?.trim();
    description = description?.trim();

    // Validate input (title must exist and be a string)
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    if (title.length > 100) {
        return res.status(400).json({ error: "Title too long" });
    }

    try {
        // Create new task in the database
        const task = await prisma.task.create({
            data: {
                title,
                description: description || "",
                dueDate: dueDate ? new Date(dueDate) : null,
                status: status || "todo",
                userId: (req as any).user?.userId || null,
            },
        });

        // Return created task with 201 status
        res.status(201).json(task);
    } catch (error) {
        // Handle database or server errors
        res.status(500).json({ error: "Error creating task" });
    }
};

// Update an existing task
export const updateTask = async (req: Request, res: Response) => {
    try {
        // Update task using ID and request body data
        const task = await prisma.task.update({
            where: { id: Number(req.params.id) },
            data: {
                ...req.body,
                dueDate: req.body.dueDate
                    ? new Date(req.body.dueDate)
                    : null,
            },
        });

        // Return updated task
        res.status(200).json(task);
    } catch (error) {
        // If task not found or update fails
        res.status(404).json({ error: "Task not found or update failed" });
    }
};

// Delete a task
export const deleteTask = async (req: Request, res: Response) => {
    try {
        // Delete task by ID
        await prisma.task.delete({
            where: { id: Number(req.params.id) },
        });

        // Send success message
        res.status(200).json({ message: "Task deleted" });
    } catch (error) {
        // If task not found
        res.status(404).json({ error: "Task not found" });
    }
};