import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { sampleOrders } from "@/lib/cv/sample-data";

export default function AdminOrdersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase text-emerald-700">Admin</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950">Захиалга ба төлбөр</h1>
      <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Order</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Provider</th>
              <th className="px-4 py-3 font-semibold">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {sampleOrders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-4 font-medium text-slate-950">{order.id}</td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-2">
                    {order.status === "paid" ? (
                      <CheckCircle2 className="text-emerald-700" size={16} />
                    ) : (
                      <AlertTriangle className="text-amber-700" size={16} />
                    )}
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-slate-700">
                  {order.amount.toLocaleString()} {order.currency}
                </td>
                <td className="px-4 py-4 text-slate-700">{order.provider}</td>
                <td className="px-4 py-4 text-slate-700">2026-07-20</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
