import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || connectionString.includes("YOUR_PASSWORD")) {
    throw new Error("DATABASE_URL is not configured in web/.env.local");
  }

  const sqlPath = path.join(
    process.cwd(),
    "prisma/migrations/20261231_seatwise_enhancements.sql"
  );
  const sql = fs.readFileSync(sqlPath, "utf8");

  const pool = new Pool({ connectionString });
  try {
    await pool.query(sql);
    console.log("Additive enhancements migration applied successfully.");
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
