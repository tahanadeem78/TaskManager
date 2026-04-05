import "dotenv/config";
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from "@prisma/adapter-pg";

// This adapter connects Prisma to PostgreSQL using the connection string
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

// Create Prisma client instance using the PostgreSQL adapter
// This is what we use in the server to talk to the database
const prisma = new PrismaClient({ adapter });

// Export prisma so it can be used in server.ts
export default prisma;

//This file sets up the Prisma client and connects the application to the
//PostgreSQL database using the connection string from the .env file.
// The Prisma client is then exported and used in the server file to perform
// database operations such as creating, reading, updating, and deleting tasks.