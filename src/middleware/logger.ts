import { Request, Response, NextFunction } from "express";

// Middleware function to log incoming requests
export const logger = (req: Request, res: Response, next: NextFunction) => {
    // Log the HTTP method and requested URL (e.g., GET /api/tasks)
    console.log(`${req.method} ${req.url}`);

    // Pass control to the next middleware or route handler
    next();
};