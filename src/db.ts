import "dotenv/config";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env and configure it.");
}

export const pool = new Pool({ connectionString });

export async function checkDatabaseConnection(): Promise<void> {
  const result = await pool.query<{ now: Date }>("SELECT NOW()");
  console.log(`Connected to PostgreSQL at ${result.rows[0].now.toISOString()}`);
}

async function main(): Promise<void> {
  try {
    await checkDatabaseConnection();
  } catch (error) {
    console.error("Could not connect to PostgreSQL:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  void main();
}
