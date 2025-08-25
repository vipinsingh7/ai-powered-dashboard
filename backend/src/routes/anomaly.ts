import { Router } from "express";
import { z } from "zod";
import { zscoreAnomalies } from "../services/anomaly.js";

const router = Router();

const BodySchema = z.object({
  values: z.array(z.number()),
  threshold: z.number().min(0.1).max(10).default(2.0)
});

router.post("/", (req, res) => {
  const parse = BodySchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const { values, threshold } = parse.data;
  const anomalies = zscoreAnomalies(values, threshold);
  res.json({ anomalies });
});

export default router;
