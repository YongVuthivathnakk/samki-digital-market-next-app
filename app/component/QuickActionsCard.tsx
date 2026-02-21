import { ReactNode } from 'react';

interface QuickActionsCardProps {
  icon: ReactNode;
  label: string;
  bgColor: string;
  onClick?: () => void;
}

export default function QuickActionsCard({ icon, label, bgColor, onClick }: QuickActionsCardProps) {
  return (
    <button
      onClick={onClick}
      className={`${bgColor} rounded-lg p-6 flex flex-col items-center justify-center gap-3 text-white font-semibold hover:shadow-lg transition-shadow duration-200 h-32`}
    >
      <div className="w-12 h-12 flex items-center justify-center">
        {icon}
      </div>
      <span>{label}</span>
    </button>
  );
}
