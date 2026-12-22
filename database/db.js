import pg from "pg";

// Heroku supplies DATABASE_URL. Locally, pg reads the PG* settings in .env.
const url = process.env.DATABASE_URL;
const pool = new pg.Pool({
  connectionString: url,
  ssl: url ? { rejectUnauthorized: true } : false,
  max: 5,
  connectionTimeoutMillis: 5000,
});

pool.on("error", (error) => {
  console.error("Idle PostgreSQL connection failed", error.code ?? error.name);
});

export async function checkDatabase() {
  await pool.query("SELECT 1");
}
