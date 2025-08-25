import { Router } from "express";
import { z } from "zod";
import { chatCompletion } from "../services/ai.js";

const router = Router();

const BodySchema = z.object({
  prompt: z.string().min(1)
});

router.post("/chat", async (req, res) => {
  const parsed = BodySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { prompt } = parsed.data;
  try {
    const answer = await chatCompletion(prompt);
    res.json({ answer });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || "AI error" });
  }
});

export default router;
