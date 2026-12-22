import { createServer } from "node:http";
import express from "express";
import app from "./backend/app.js";

const server = createServer(app);
const development = process.argv.includes("--dev");
const port = Number(process.env.PORT || 3000);

if (development) {
  // Attach Vite to the same HTTP server as Express, including live reload.
  const { createServer: createViteServer } = await import("vite");
  const vite = await createViteServer({
    root: "frontend",
    configLoader: "native", // Avoid temporary config files triggering node --watch.
    server: { middlewareMode: true, ws: { server } },
  });
  app.use(vite.middlewares);
} else {
  // Heroku runs the build first, so Vite is unnecessary at runtime.
  app.use(express.static("frontend/dist"));
}

server.listen(port, development ? "127.0.0.1" : undefined, () => {
  console.log(`DungeonCrawlerApp listening on port ${port}`);
});
