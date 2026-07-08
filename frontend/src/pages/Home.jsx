import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchSalesOrders } from "../redux/slices/salesOrdersSlice";
import OrdersGrid from "../components/OrdersGrid";

// Screen 2 - Home. First screen shown when the app runs.
export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    list: orders,
    status,
    error,
  } = useSelector((state) => state.salesOrders);

  useEffect(() => {
    dispatch(fetchSalesOrders());
  }, [dispatch]);

  const orderCount = orders.length;
  const totalRevenue = orders.reduce(
    (sum, order) => sum + (Number(order.totalIncl) || 0),
    0,
  );
  const averageOrderValue = orderCount > 0 ? totalRevenue / orderCount : 0;

  const moneyFormatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const summaryCards = [
    {
      label: "Total Orders",
      value: orderCount,
      hint: "Saved sales orders in the system",
    },
    {
      label: "Total Revenue",
      value: `Rs. ${moneyFormatter.format(totalRevenue)}`,
      hint: "Combined value of all invoices",
    },
    {
      label: "Average Order",
      value: `Rs. ${moneyFormatter.format(averageOrderValue)}`,
      hint: "Average invoice total",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-brand-50/40 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="relative px-6 py-8 sm:px-8">
            <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_top_right,rgba(51,102,204,0.18),transparent_70%)] lg:block" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                  Sales dashboard
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Manage sales orders with a cleaner, faster workflow
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                  Review invoice totals, open existing orders with a double
                  click, and create new entries from one focused screen.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => dispatch(fetchSalesOrders())}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/sales-order")}
                  className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
                >
                  Add New Order
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                {card.value}
              </p>
              <p className="mt-2 text-sm text-slate-500">{card.hint}</p>
            </div>
          ))}
        </section>

        {status === "loading" ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Loading orders...
            </p>
          </div>
        ) : status === "failed" ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
            <p className="text-sm font-semibold text-rose-700">
              Unable to load orders
            </p>
            <p className="mt-2 text-sm text-rose-600">
              {error || "Please try again in a moment."}
            </p>
            <button
              type="button"
              onClick={() => dispatch(fetchSalesOrders())}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              Retry
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-900">
              No orders yet
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Create your first sales order to start tracking invoices and
              totals.
            </p>
            <button
              type="button"
              onClick={() => navigate("/sales-order")}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
            >
              Create First Order
            </button>
          </div>
        ) : (
          <OrdersGrid
            orders={orders}
            onRowDoubleClick={(id) => navigate(`/sales-order/${id}`)}
          />
        )}
      </div>
    </div>
  );
}
