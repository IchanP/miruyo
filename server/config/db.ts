import pg, { type PoolConfig } from "pg";
import { Config } from "./environment.ts";

const { Pool } = pg;

const poolConfig: PoolConfig = {
  // TODO swap to pino/http logger
  onConnect: () => console.log("Client successfully connected."),
  connectionString: Config.databaseUrl
};

const pool = new Pool(poolConfig);
pool.on("error", (err: Error) => {
  // TODO swap this to pino/http logging thing
  console.error("Unexpected err on idle client", err);
});

export { pool };



