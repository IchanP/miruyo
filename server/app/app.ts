import express, { type Express, type Request, type Response } from "express";
import { Config } from "../config/environment.ts";

const app: Express = express();

export { app };