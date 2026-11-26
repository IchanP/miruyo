import { app } from "./app.ts";
import { Config } from "../config/environment.ts";
import { pool } from "../config/db.ts";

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