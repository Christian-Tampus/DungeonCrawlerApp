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
console.log("[SYSTEM MESSAGE] app.js: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import express from "express";
import {checkDatabase} from "../database/db.js";

/*
==================================================
Constants
==================================================
*/
const APP = express();

/*
==================================================
API: test
==================================================
*/
APP.get("/api/test", async(request, response) => {
  response.set("Cache-Control", "no-store");

  try {
    /*
    ==================================================
    This calls the checkDatabase() function from db.js to verify that the application can connect to the database
    ==================================================
    */
    await checkDatabase();

    response.json({
      api: "online",
      database: "connected"
    });
  } catch (error) {
    if (error.code) {
      console.error("[SYSTEM ERROR] app.js: checkDatabase() Failed! Error Code: ", error.code);
    } else if (error.name) {
      console.error("[SYSTEM ERROR] app.js: checkDatabase() Failed! Error Name: ", error.name);
    } else {
      console.error("[SYSTEM ERROR] app.js: checkDatabase() Failed! Error Code Unknown!");
    }

    response.status(503).json({
      api: "online",
      database: "unavailable"
    });
  }
});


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