/*
==================================================
Last Updated: 12/22/2026
Updated By: Christian Tampus
Version: [1]
==================================================
*/

/*
==================================================
Program Start
==================================================
*/
console.log("[SYSTEM MESSAGE] db.js: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import pg from "pg";

/*
==================================================
Constants
==================================================
*/

/*
==================================================
Heroku supplies DATABASE_URL, locally, pg reads the PG* settings in .env
==================================================
*/
const URL = process.env.DATABASE_URL;
const DATABASE_POOL = new pg.Pool({
  connectionString: URL,
  ssl: URL ? {rejectUnauthorized: true} : false,
  max: 5,
  connectionTimeoutMillis: 5000,
});

/*
==================================================
DATABASE_POOL Error Handling
==================================================
*/
DATABASE_POOL.on("error", (error) => {
  if (error.code) {
    console.error("[SYSTEM ERROR] db.js: Idle PostgreSQL Connection Failed! Error Code: ", error.code);
  } else if (error.name) {
    console.error("[SYSTEM ERROR] db.js: Idle PostgreSQL Connection Failed! Error Name: ", error.name);
  } else {
    console.error("[SYSTEM ERROR] db.js: Idle PostgreSQL Connection Failed! Error Code Unknown!");
  }
});

/*
==================================================
Exports checkDatabase() function to verify the application can connect to the database
==================================================
*/
export async function checkDatabase() {
  await DATABASE_POOL.query("SELECT 1");
}

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] db.js: Program End!");