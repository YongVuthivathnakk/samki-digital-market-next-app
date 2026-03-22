import { TrendingUp, TrendingDown } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  unitsSold: number;
  growth: number;
}

interface TopProductContainerProps {
  products?: Product[];
}

export default function TopProductContainer({ products }: TopProductContainerProps) {
  const defaultProducts: Product[] = [
    { id: 1, name: 'Mango', image: '🥭', price: 1.25, unitsSold: 10, growth: 15 },
    { id: 2, name: 'Mango', image: '🥭', price: 945, unitsSold: 9, growth: 8 },
    { id: 3, name: 'Dried mango', image: '🥭', price: 780, unitsSold: 6, growth: -3 },
    { id: 4, name: 'Mango', image: '🥭', price: 670, unitsSold: 4, growth: 12 },
    { id: 5, name: 'Mango', image: '🥭', price: 490, unitsSold: 9, growth: 5 },
    { id: 6, name: 'Mango', image: '🥭', price: 490, unitsSold: 9, growth: 5 },
    { id: 7, name: 'Mango', image: '🥭', price: 490, unitsSold: 9, growth: 5 },
  ];

  const displayProducts = products || defaultProducts;

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-6 h-full flex flex-col">
      <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-100 mb-6">Top Products</h3>

      <div className="space-y-4 flex-1 overflow-y-auto min-h-0">
        {displayProducts.map((product) => (
          <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-800 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-700 transition flex-shrink-0">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 bg-white dark:bg-zinc-700 rounded-lg flex items-center justify-center text-2xl border border-gray-200 dark:border-zinc-600">
                {product.image}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 dark:text-zinc-100">{product.name}</p>
                <p className="text-sm text-gray-600 dark:text-zinc-400">{product.unitsSold} sold</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="font-bold text-gray-900 dark:text-zinc-100">${product.price}</p>
              </div>
              <div className={`flex items-center gap-1 font-semibold ${product.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {product.growth >= 0 ? (
                  <>
                    <TrendingUp className="w-4 h-4" />
                    <span>+{product.growth}%</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-4 h-4" />
                    <span>{product.growth}%</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
