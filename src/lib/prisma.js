import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
const { Pool } = pg;
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set. Check your .env file.");
}
const pool = new Pool({ connectionString: databaseUrl });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
});
const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("DB Connected via Prisma");
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(`Database connection error object: ${error}`);
        }
        else if (typeof error === 'string') {
            console.error(`Database connection error: ${error}`);
        }
        else {
            console.error(error);
        }
    }
};
const disconnectDB = async () => {
    await prisma.$disconnect();
};
export { prisma, connectDB, disconnectDB };
