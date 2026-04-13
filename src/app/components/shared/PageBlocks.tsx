import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface PageBadgeProps {
  children: ReactNode;
  className?: string;
}

export function PageBadge({ children, className = "" }: PageBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${className}`.trim()}
    >
      {children}
    </div>
  );
}

interface PageBackButtonProps {
  label: string;
  onClick: () => void;
}

export function PageBackButton({ label, onClick }: PageBackButtonProps) {
  return (
    <button
      onClick={onClick}
      className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:text-primary"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </button>
  );
}

interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-3xl bg-stone-50 p-5">
      <div className="mb-2 text-sm text-muted-foreground">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
