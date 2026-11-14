import { app } from "./app.ts";
import { Config } from "../config/environment.ts";

const PORT = Config.port;

app.listen(PORT, () => {
  console.log("Miruyo express server listening on port: " + PORT);
});