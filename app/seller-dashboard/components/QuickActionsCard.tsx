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
      className={`${bgColor} rounded-xl p-6 flex flex-col items-center justify-center gap-3 text-white font-semibold hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 h-32 group cursor-pointer shadow-lg border border-white/20`}
    >
      <div className="w-12 h-12 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 drop-shadow-md">
        {icon}
      </div>
      <span className="text-sm sm:text-base drop-shadow-md">{label}</span>
    </button>
  );
}
