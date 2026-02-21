import { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  change: string;
  changeType: 'positive' | 'negative';
  bgColor: string;
  iconColor: string;
}

export default function StatCard({ icon, title, value, change, changeType, bgColor, iconColor }: StatCardProps) {
  const changeColor = changeType === 'positive' ? 'text-green-600' : 'text-red-600';

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-2">{value}</h3>
          <p className={`${changeColor} text-xs mt-2`}>{change}</p>
        </div>
        <div className={`w-16 h-16 ${bgColor} rounded-lg flex items-center justify-center`}>
          <div className={iconColor}>{icon}</div>
        </div>
      </div>
    </div>
  );
}
