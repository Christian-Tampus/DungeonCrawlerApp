/*
==================================================
Last Updated: 12/24/2026
Updated By: Christian Tampus
Version: [2]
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
import bcrypt from "bcrypt";

/*
==================================================
Constants
==================================================
*/
const SALT_ROUNDS = 12; //Computational Work: 2¹² = 4,096
const URL = process.env.DATABASE_URL;
const DATABASE_POOL = new pg.Pool({
  connectionString: URL,
  ssl: URL ? {rejectUnauthorized: true} : false,
  max: 5,
  connectionTimeoutMillis: 5000,
});

/*
==================================================
Function: checkForSQLInjection() Checcks for potential SQL injections
==================================================
*/
function checkForSQLInjection(...input) {
  const SQL_INJECTION_PATTERN = /\b(UNION\s+(ALL\s+)?SELECT|DROP\s+TABLE|DELETE\s+FROM|INSERT\s+INTO|ALTER\s+TABLE|TRUNCATE\s+TABLE)\b|--|\/\*/i;

  for (let index = 0; index < input.length; index++) {
    if (SQL_INJECTION_PATTERN.test(input[index])) {
      return true;
    }
  }

  return false;
}

/*
==================================================
Function: createAccount() Creates a new user account given a username & password
==================================================
*/
export async function createAccount(username, password) {
  const POTENTIAL_SQL_INJECTION = checkForSQLInjection(username, password);

  if (POTENTIAL_SQL_INJECTION == true) {
    return false;
  }

  const VALID_PASSWORD_BYTE_LENGTH = Buffer.byteLength(password, "utf8") <= 72;

  if (VALID_PASSWORD_BYTE_LENGTH == false) {
    console.log("[SYSTEM MESSAGE] db.js: Login Error, Password Byte Size Exceeds 72 Limit!");

    return false;
  }

  const SALT = await bcrypt.genSalt(SALT_ROUNDS); // This SALT is redunant, keep for educational purposes
  const PASSWORD_HASH = await bcrypt.hash(password, SALT);

  const CREATE_ACCOUNT_QUERY = await DATABASE_POOL.query(
    `INSERT INTO "userTable" (username, "passwordHash", salt) VALUES ($1, $2, $3) ON CONFLICT (username) DO NOTHING`,
    [username, PASSWORD_HASH, SALT]
  );

  if (CREATE_ACCOUNT_QUERY.rowCount == 1) {
    console.log("[SYSTEM MESSAGE] db.js: Account Created Successfully!");

    return true;
  }

  console.log("[SYSTEM MESSAGE] db.js: Account Creation Failed!");

  return false;
}

/*
==================================================
Function: login() Logs a user in given username & password
==================================================
*/
export async function login(username, password) {
  const POTENTIAL_SQL_INJECTION = checkForSQLInjection(username, password);
  
  if (POTENTIAL_SQL_INJECTION == true) {
    return false;
  }

  const VALID_PASSWORD_BYTE_LENGTH = Buffer.byteLength(password, "utf8") <= 72;

  if (VALID_PASSWORD_BYTE_LENGTH == false) {
    console.log("[SYSTEM MESSAGE] db.js: Login Error, Password Byte Size Exceeds 72 Limit!");

    return false;
  }

  const LOGIN_QUERY = await DATABASE_POOL.query(
    `SELECT "passwordHash" FROM "userTable" WHERE username = $1`,
    [username]
  );

  if (LOGIN_QUERY.rowCount == 0) {
    console.log("[SYSTEM MESSAGE] db.js: Login Error, Username Not Found!");

    return false;
  }

  const PASSWORD_HASH = LOGIN_QUERY.rows[0].passwordHash;
  const PASSWORD_MATCH = await bcrypt.compare(password, PASSWORD_HASH);

  if (PASSWORD_MATCH == false) {
    console.log("[SYSTEM MESSAGE] db.js: Login Error, Password Incorrect!");

    return false;
  }

  return true;
}

/*
==================================================
Function: checkDatabase() Verifies if the database connection is online and responsive
==================================================
*/
export async function checkDatabase() {
  try {
    await DATABASE_POOL.query("SELECT 1");
    console.log("[SYSTEM MESSAGE] db.js: Database Connection Success!");
    return true;
  } catch (error) {
    console.error("[SYSTEM MESSAGE] db.js: Database Connection Error:", error.message);
    return false;
  }
}

/*
==================================================
Database Error Event Listener
==================================================
*/
DATABASE_POOL.on("error", (error) => {
    console.error("[SYSTEM MESSAGE] db.js: Database Error: ", error.message);
});

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] db.js: Program End!");