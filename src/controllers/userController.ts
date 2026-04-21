import { Request, Response } from "express";
import prisma from "../lib/prisma";
import { Prisma } from "../generated/prisma/client";

// Create a new user
export const createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;

    // Check if required fields are provided
    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }

    // Basic validation to check if email looks valid
    if (typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email required" });
    }

    try {
        // Create user in the database
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: "temp123" // temporary fix until we add bcrypt
            },
        });

        // Return created user with 201 status
        res.status(201).json(user);
    } catch (error) {
        // Handle duplicate email error from Prisma
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === "P2002") {
                return res.status(400).json({ error: "Email already exists" });
            }
        }

        console.error(error);

        // Generic error response
        res.status(500).json({ error: "Error creating user" });
    }
};

// Get all users
export const getAllUsers = async (req: Request, res: Response) => {
    try {
        // Fetch all users and include their related tasks
        const users = await prisma.user.findMany({
            include: {
                tasks: true,
            },
        });

        res.json(users);
    } catch (error) {
        // Handle server error
        res.status(500).json({ error: "Error fetching users" });
    }
};

// Get one user by ID
export const getUserById = async (req: Request, res: Response) => {
    try {
        // Find user using ID from request parameters
        const user = await prisma.user.findUnique({
            where: { id: Number(req.params.id) },
            include: {
                tasks: true,
            },
        });

        // If user is not found, return 404
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        // Return user data
        res.json(user);
    } catch (error) {
        // Handle unexpected errors
        res.status(500).json({ error: "Error fetching user" });
    }
};