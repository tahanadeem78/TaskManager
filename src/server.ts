import express, { Request, Response } from "express";
import taskRoutes from "./routes/taskRoutes";
import userRoutes from "./routes/userRoutes";
import { logger } from "./middleware/logger";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Logging middleware
app.use(logger);

const swaggerDocument = YAML.load("./swagger.yaml");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Simple route to check if server is running
app.get("/", (req: Request, res: Response) => {
    res.send("Task Manager API is running....:)");
});

// Task routes
app.use("/api/tasks", taskRoutes);

// User routes
app.use("/api/users", userRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});