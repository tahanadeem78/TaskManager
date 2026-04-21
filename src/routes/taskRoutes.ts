import express from "express";
import { verifyToken } from "../middleware/authMiddleware";
import {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
} from "../controllers/taskController";

// Create a router instance for task-related routes
const router = express.Router();

// Route to get all tasks
router.get("/", getAllTasks);

// Route to get a single task by its ID
router.get("/:id", getTaskById);

router.post("/", verifyToken, createTask);
router.patch("/:id", verifyToken, updateTask);
router.delete("/:id", verifyToken, deleteTask);

// Export the router so it can be used in server.ts
export default router;