type Row = { id: number; customer: string; plan: string; mrr: number; churnRisk: string };

export default function DataTable({ rows }: { rows: Row[] }) {
  return (
    <div className="card p-4">
      <div className="text-slate-700 font-semibold mb-3">Customers</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left bg-slate-100">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Customer</th>
              <th className="p-2">Plan</th>
              <th className="p-2">MRR</th>
              <th className="p-2">Churn Risk</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-b last:border-none">
                <td className="p-2">{r.id}</td>
                <td className="p-2">{r.customer}</td>
                <td className="p-2">{r.plan}</td>
                <td className="p-2">₹{r.mrr.toLocaleString()}</td>
                <td className="p-2">{r.churnRisk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
