import express, { Request, Response } from "express";
import taskRoutes from "./routes/taskRoutes";
import userRoutes from "./routes/userRoutes";
import { logger } from "./middleware/logger";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import authRoutes from "./routes/auth";

// Create the Express app
const app = express();

// Use port from environment variables if available, otherwise default to 3000
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

app.use("/api/auth", authRoutes);

// Custom logging middleware to log incoming requests
app.use(logger);

// Load Swagger documentation from YAML file
const swaggerDocument = YAML.load("./swagger.yaml");

// Serve API documentation at /api-docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Basic route to check if the server is running
app.get("/", (req: Request, res: Response) => {
    res.send("Task Manager API is running....:)");
});

// Register task-related routes under /api/tasks
app.use("/api/tasks", taskRoutes);

// Register user-related routes under /api/users
app.use("/api/users", userRoutes);

// Start the server and listen on the defined port
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});