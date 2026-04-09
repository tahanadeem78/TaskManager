import { Request, Response } from "express";
import prisma from "../lib/prisma";

// Get all tasks
export const getAllTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await prisma.task.findMany({
            include: {
                user: true,
            },
        });

        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
};

// Get one task by ID
export const getTaskById = async (req: Request, res: Response) => {
    try {
        const task = await prisma.task.findUnique({
            where: { id: Number(req.params.id) },
            include: {
                user: true,
            },
        });

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: "Something went wrong" });
    }
};

// Create a new task
export const createTask = async (req: Request, res: Response) => {
    const { title, description, userId } = req.body;

    if (!title || typeof title !== "string") {
        return res.status(400).json({ error: "Valid title is required" });
    }

    try {
        const task = await prisma.task.create({
            data: {
                title,
                description: description || "",
                userId: userId || null,
            },
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: "Error creating task" });
    }
};

// Update a task
export const updateTask = async (req: Request, res: Response) => {
    try {
        const task = await prisma.task.update({
            where: { id: Number(req.params.id) },
            data: req.body,
        });

        res.status(200).json(task);
    } catch (error) {
        res.status(404).json({ error: "Task not found or update failed" });
    }
};

// Delete a task
export const deleteTask = async (req: Request, res: Response) => {
    try {
        await prisma.task.delete({
            where: { id: Number(req.params.id) },
        });

        res.status(200).json({ message: "Task deleted" });
    } catch (error) {
        res.status(404).json({ error: "Task not found" });
    }
};