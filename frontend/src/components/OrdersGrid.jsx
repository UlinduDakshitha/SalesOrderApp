// Renders the list of saved sales orders on Screen 2 (Home).
// Columns are defined here (Invoice No, Date, Customer, Reference, totals) -
// "you can define columns in the grid as you wish" per the spec.
export default function OrdersGrid({ orders, onRowDoubleClick }) {
  const moneyFormatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Invoice No
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Invoice Date
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Customer
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Reference No
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Total Excl
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Total Tax
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Total Incl
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  No orders yet. Click "Add New Order" to create one.
                </td>
              </tr>
            )}
            {orders.map((order) => (
              <tr
                key={order.id}
                className="cursor-pointer transition hover:bg-brand-50/60"
                onDoubleClick={() => onRowDoubleClick(order.id)}
                title="Double click to open and edit this order"
              >
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">
                  {order.invoiceNo}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {order.invoiceDate
                    ? dateFormatter.format(new Date(order.invoiceDate))
                    : "-"}
                </td>
                <td className="px-4 py-3 text-slate-700">{order.clientName}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {order.referenceNo || "-"}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">
                  {moneyFormatter.format(Number(order.totalExcl) || 0)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right text-slate-700">
                  {moneyFormatter.format(Number(order.totalTax) || 0)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-900">
                  {moneyFormatter.format(Number(order.totalIncl) || 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
