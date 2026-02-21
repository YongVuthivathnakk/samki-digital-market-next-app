import { ReactNode } from 'react';

interface SidebarCardProps {
  icon: ReactNode;
  label: string;
}

export default function SidebarCard({ icon, label }: SidebarCardProps) {
  return (
    <div className="p-3 rounded-lg hover:bg-teal-700 hover:ml-3 transition-all duration-300 ease-in-out cursor-pointer flex items-center gap-3">
      {icon}
      <span>{label}</span>
    </div>
  );
}
