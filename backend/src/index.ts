import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import metricsRouter from "./routes/metrics.js";
import forecastRouter from "./routes/forecast.js";
import anomalyRouter from "./routes/anomaly.js";
import chatRouter from "./routes/chat.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors({ origin: process.env.ALLOW_ORIGIN || "*" }));
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/metrics", metricsRouter);
app.use("/api/forecast", forecastRouter);
app.use("/api/anomaly", anomalyRouter);
app.use("/api/ai", chatRouter);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
