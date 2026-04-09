import { Request, Response } from "express";
import prisma from "../lib/prisma";
import { Prisma } from "../generated/prisma/client";

// Create a new user
export const createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }

    if (typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email required" });
    }

    try {
        const user = await prisma.user.create({
            data: { name, email },
        });

        res.status(201).json(user);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === "P2002") {
                return res.status(400).json({ error: "Email already exists" });
            }
        }

        console.error(error);
        res.status(500).json({ error: "Error creating user" });
    }
};

// Get all users
export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                tasks: true,
            },
        });

        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Error fetching users" });
    }
};

// Get one user by ID
export const getUserById = async (req: Request, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: Number(req.params.id) },
            include: {
                tasks: true,
            },
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: "Error fetching user" });
    }
};