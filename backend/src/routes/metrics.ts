import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  // Mock KPIs, table data and timeseries
  const now = new Date();
  const days = 30;
  const series = Array.from({ length: days }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (days - 1 - i));
    const value = Math.round(500 + 100 * Math.sin(i / 3) + (Math.random() * 40 - 20));
    return { date: d.toISOString().slice(0, 10), value };
  });

  const kpis = [
    { title: "Revenue", value: 124500, delta: 8.2 },
    { title: "Active Users", value: 8621, delta: -1.4 },
    { title: "Conversion", value: 3.7, delta: 0.5, suffix: "%" },
    { title: "Tickets Open", value: 48, delta: -12.0 }
  ];

  const table = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    customer: `Customer ${i + 1}`,
    plan: ["Free", "Pro", "Business"][i % 3],
    mrr: Math.round(50 + Math.random() * 950),
    churnRisk: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)]
  }));

  res.json({ kpis, series, table });
});

export default router;
