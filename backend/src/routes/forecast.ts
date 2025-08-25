import { Router } from "express";
import { z } from "zod";
import { simpleExponentialSmoothing } from "../services/forecast.js";

const router = Router();

const BodySchema = z.object({
  values: z.array(z.number()),
  horizon: z.number().int().min(1).max(30).default(7),
  alpha: z.number().min(0.01).max(0.99).default(0.4)
});

router.post("/", (req, res) => {
  const parse = BodySchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const { values, horizon, alpha } = parse.data;
  const forecast = simpleExponentialSmoothing(values, alpha, horizon);
  res.json({ forecast });
});

export default router;
