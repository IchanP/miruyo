import * as z from "zod";

const zodConfig = z.object({
  databaseUrl: z.string(),
  port: z.coerce.number()
});

const input = {
  databaseUrl: process.env.DATABASE_URL,
  port: process.env.PORT
};

const Config = zodConfig.parse(input);

export { Config };