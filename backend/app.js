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
console.log("[SYSTEM MESSAGE] app.js: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import express from "express";
import {checkDatabase} from "../database/db.js";
import authentication from "./authentication.js";

/*
==================================================
Constants
==================================================
*/
const APP = express();

/*
==================================================
Middleware
==================================================
*/
APP.use(express.json());
APP.use(express.urlencoded({extended: false}));

/*
==================================================
API Routes
==================================================
*/
APP.use("/api", authentication);

/*
==================================================
Keep unknown API routes out of the React frontend
==================================================
*/
APP.use("/api", (request, response) => {
  response.status(404).json({
    error: "Invalid API Route!"
  });
});

/*
==================================================
Export The Express APP for server.js to use
==================================================
*/
export default APP;

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] app.js: Program End!");