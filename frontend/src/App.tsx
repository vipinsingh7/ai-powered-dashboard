import { useEffect, useState } from "react";
import KpiCard from "./components/KpiCard";
import TimeseriesChart from "./components/TimeseriesChart";
import DataTable from "./components/DataTable";
import ChatPanel from "./components/ChatPanel";
import { api } from "./lib/api";

type KPI = { title: string; value: number; delta: number; suffix?: string };
type Row = { id: number; customer: string; plan: string; mrr: number; churnRisk: string };
type Point = { date: string; value: number };

export default function App() {
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [rows, setRows] = useState<Row[]>([]);
  const [series, setSeries] = useState<Point[]>([]);
  const [forecast, setForecast] = useState<number[]>([]);
  const [anomalies, setAnomalies] = useState<number[]>([]);

  useEffect(() => {
    api.get("/metrics").then(({ data }) => {
      setKpis(data.kpis);
      setRows(data.table);
      setSeries(data.series);
      // Fetch forecast & anomalies
      api.post("/forecast", { values: data.series.map((p: Point) => p.value), horizon: 7, alpha: 0.4 })
        .then(({ data }) => setForecast(data.forecast));
      api.post("/anomaly", { values: data.series.map((p: Point) => p.value), threshold: 2.2 })
        .then(({ data }) => setAnomalies(data.anomalies.map((a: any) => a.index)));
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">AI-Powered Dashboard</h1>
        <a href="https://github.com/" target="_blank" className="text-sm text-indigo-700 underline">Docs</a>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <TimeseriesChart data={series} />
          <div className="card p-4">
            <div className="text-slate-700 font-semibold mb-2">Forecast (next 7 days)</div>
            <div className="text-slate-600 text-sm">{forecast.join(", ")}</div>
            <div className="text-slate-500 text-xs mt-1">Model: Simple Exponential Smoothing (alpha=0.4)</div>
          </div>

          <div className="card p-4">
            <div className="text-slate-700 font-semibold mb-2">Detected Anomalies</div>
            <div className="text-slate-600 text-sm">
              {anomalies.length ? `Indices: ${anomalies.join(", ")}` : "None detected"}
            </div>
            <div className="text-slate-500 text-xs mt-1">Method: Z-score thresholding (2.2)</div>
          </div>
        </div>

        <ChatPanel />
      </section>

      <section>
        <DataTable rows={rows} />
      </section>
    </div>
  );
}
