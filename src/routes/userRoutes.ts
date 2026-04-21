import express from "express";
import {
    createUser,
    getAllUsers,
    getUserById,
} from "../controllers/userController";

// Create a router instance for user-related routes
const router = express.Router();

// Route to create a new user
router.post("/", createUser);

// Route to get all users
router.get("/", getAllUsers);

// Route to get a specific user by ID
router.get("/:id", getUserById);

// Export the router so it can be used in the main server file
export default router;