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
console.log("[SYSTEM MESSAGE] server.js: Program Start!");

/*
==================================================
Dependencies
==================================================
*/
import {createServer} from "node:http";
import express from "express";
import app from "./backend/app.js";

/*
==================================================
Constants
==================================================
*/
const PORT_NUMBER = 3000;
const SERVER = createServer(app);
const DEVELOPMENT = process.argv.includes("--dev");
const PORT = Number(process.env.PORT || PORT_NUMBER);

if (DEVELOPMENT) {
  /*
  ==================================================
  Attach Vite to the same HTTP server as Express, including live reload
  ==================================================
  */
  const {createServer: CREATE_VITE_SERVER} = await import("vite");

  const VITE = await CREATE_VITE_SERVER({
    root: "frontend",
    /*
    ==================================================
    Avoid temporary config files triggering node --watch
    ==================================================
    */
    configLoader: "native",
    server: {
      middlewareMode: true,
      ws: {SERVER},
    }
  });

  app.use(VITE.middlewares);
} else {
  /*
  ==================================================
  Heroku runs the build first, so Vite is unnecessary at runtime
  ==================================================
  */
  app.use(express.static("frontend/dist"));
}

SERVER.listen(PORT, DEVELOPMENT ? "127.0.0.1" : undefined, () => {
  console.log("[SYSTEM MESSAGE] server.js: Dungeon Crawler App Is Listening On Port " + PORT);
});

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] server.js: Program End!");