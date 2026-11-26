import { app } from "./app.ts";
import { Config } from "../config/environment.ts";
import type { NextFunction, Request, Response } from "express";
import { router } from "./router/router.ts";
import { pool } from "../config/db.ts";

const PORT = Config.port;

const server = app.listen(PORT, (err) => {
  console.log(err || "Miruyo express server listening on port: " + PORT);
});

app.use(router);

// Middleware (should move out to own file)
app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if( err instanceof Error ) {
    console.error(err.stack);
  }

  if( res.headersSent ) {
    next(err);
    return;
  }
  
  // TODO zod validation fail should return 400
  res.status(500).send( { error: "Something broke!" });
});


async function shutdown(reason: string) {
  console.log("Closing server due to: " + reason);
  server.closeIdleConnections();
  server.closeAllConnections();
  await pool.end();

  server.close(() => {
    console.log("HTTP Server closed");
  });
}

// eslint-disable-next-line @typescript-eslint/no-misused-promises
process.on("SIGINT", () => shutdown("SIGINT"));
// eslint-disable-next-line @typescript-eslint/no-misused-promises
process.on("SIGTERM", () => shutdown("SIGTERM"));