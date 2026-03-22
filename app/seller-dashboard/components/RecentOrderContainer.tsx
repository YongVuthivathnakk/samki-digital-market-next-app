interface Order {
  id: string;
  customer: string;
  avatar: string;
  amount: number;
  status: 'Delivered' | 'Processing' | 'Pending' | 'Shipped' | 'Cancelled';
  date: string;
}

interface RecentOrderContainerProps {
  orders?: Order[];
}

const statusColors: Record<string, string> = {
  Delivered: 'bg-green-100 text-green-700',
  Processing: 'bg-blue-100 text-blue-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Shipped: 'bg-indigo-100 text-indigo-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function RecentOrderContainer({ orders }: RecentOrderContainerProps) {
  const defaultOrders: Order[] = [
    { id: '#ORD-001', customer: 'Ah Hong', avatar: '👤', amount: 89.50, status: 'Delivered', date: 'Dec 15, 2023' },
    { id: '#ORD-002', customer: 'Ah Heach', avatar: '👤', amount: 156.00, status: 'Processing', date: 'Dec 14, 2023' },
    { id: '#ORD-003', customer: 'Ah Nak', avatar: '👤', amount: 67.25, status: 'Pending', date: 'Dec 14, 2023' },
    { id: '#ORD-004', customer: 'Ah Vich', avatar: '👤', amount: 234.75, status: 'Shipped', date: 'Dec 13, 2023' },
    { id: '#ORD-005', customer: 'Ah Huy', avatar: '👤', amount: 45.99, status: 'Cancelled', date: 'Dec 13, 2023' },
  ];

  const displayOrders = orders || defaultOrders;

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-100">Recent Orders</h3>
        <a href="#" className="text-teal-600 dark:text-teal-400 font-semibold hover:text-teal-700 dark:hover:text-teal-300">View All</a>
      </div>

      <div className="overflow-x-auto flex-1 min-h-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-zinc-700">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-zinc-300 text-sm">ORDER ID</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-zinc-300 text-sm">CUSTOMER</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-zinc-300 text-sm">AMOUNT</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-zinc-300 text-sm">STATUS</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-zinc-300 text-sm">DATE</th>
            </tr>
          </thead>
          <tbody>
            {displayOrders.map((order) => (
              <tr key={order.id} className="border-b border-gray-100 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition">
                <td className="py-4 px-4 font-semibold text-gray-900 dark:text-zinc-100">{order.id}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-zinc-700 flex items-center justify-center text-lg">{order.avatar}</div>
                    <span className="text-gray-900 dark:text-zinc-100">{order.customer}</span>
                  </div>
                </td>
                <td className="py-4 px-4 font-semibold text-gray-900 dark:text-zinc-100">${order.amount.toFixed(2)}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-gray-600 dark:text-zinc-400">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
