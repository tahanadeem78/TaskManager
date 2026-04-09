import { Request, Response, NextFunction } from "express";



// This middleware logs every request method and URL
export const logger = (req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.url}`);
    next();

};