"use client";

import { useState } from "react";

const orders = [
  { product: "Denim", id: "#127381", customer: "Alex Almond", date: "12 Nov 2025", item: 2, price: 120, total: 240, status: "Pending" },
  { product: "Gown", id: "#127382", customer: "Anitra Sen", date: "10 Nov 2025", item: 1, price: 220, total: 240, status: "Pending" },
  { product: "Floral", id: "#127383", customer: "John Doe", date: "12 Nov 2025", item: 2, price: 120, total: 240, status: "Completed" },
  { product: "Floral", id: "#127384", customer: "Alisha Madrin", date: "8 Nov 2025", item: 2, price: 120, total: 240, status: "Pending" },
  { product: "Gown", id: "#127385", customer: "Alex holand", date: "12 Nov 2025", item: 1, price: 120, total: 240, status: "Pending" },
  { product: "Denim", id: "#127386", customer: "Olly Sutra", date: "12 Nov 2025", item: 2, price: 120, total: 240, status: "Completed" },
];

export default function RecentOrdersCard() {
  const [sortBy, setSortBy] = useState("date");

  const sortedOrders = [...orders].sort((a, b) => {
    if (sortBy === "price") return b.price - a.price;
    if (sortBy === "item") return b.item - a.item;
    if (sortBy === "total") return b.total - a.total;
    return 0;
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Recent Orders</h2>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-full px-3 py-1 text-sm"
        >
          <option value="date">Sort by Date</option>
          <option value="price">Sort by Price</option>
          <option value="item">Sort by Item</option>
          <option value="total">Sort by Total</option>
        </select>
      </div>

      <table className="w-full text-sm">
        <thead className="bg-gradient-to-r from-green-50 to-green-50 text-slate-70">
          <tr>
            <th className="text-left py-3 px-2 font-semibold">Product</th>
            <th className="text-left py-3 px-2 font-semibold">Orders ID</th>
            <th className="text-left py-3 px-2 font-semibold">Customer Name</th>
            <th className="text-left py-3 px-2 font-semibold">Date</th>
            <th className="text-left py-3 px-2 font-semibold">Item</th>
            <th className="text-left py-3 px-2 font-semibold">Price</th>
            <th className="text-left py-3 px-2 font-semibold">Total</th>
            <th className="text-left py-3 px-2 font-semibold">Status</th>
          </tr>
        </thead>

        <tbody>
          {sortedOrders.map((order) => (
            <tr key={order.id} className="border-t hover:bg-slate-50">
              <td className="py-3 px-2">{order.product}</td>
              <td className="px-2">{order.id}</td>
              <td className="px-2">{order.customer}</td>
              <td className="px-2">{order.date}</td>
              <td className="px-2">{order.item}</td>
              <td className="px-2">${order.price}</td>
              <td className="px-2">${order.total}</td>
              <td className="px-2">
                <span
                  className={`inline-flex items-center justify-center w-28 px-3 py-1 rounded-full text-xs font-medium ${
                    order.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}