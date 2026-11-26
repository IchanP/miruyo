import { app } from "./app.ts";
import { Config } from "../config/environment.ts";
import { pool } from "../config/db.ts";
import type { NextFunction, Request, Response } from "express";

const PORT = Config.port;

app.listen(PORT, (err) => {
  console.log(err || "Miruyo express server listening on port: " + PORT);
});

app.get("/healthCheck", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.sendStatus(200);
  } catch(e) {
    console.error(e); // TODO change to logging framework
    res.sendStatus(503);
  }
});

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