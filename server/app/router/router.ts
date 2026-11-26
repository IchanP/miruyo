import express, {Router, type Request, type Response } from 'express';
import { pool } from '../../config/db.ts';

export const router: Router = express.Router();

router.get("/healthCheck", async (req: Request, res: Response) => {
  try {
    await pool.query("SELECT 1");
    res.sendStatus(200);
  } catch(e) {
    console.error(e); // TODO change to logging framework
    res.sendStatus(503);
  }
});