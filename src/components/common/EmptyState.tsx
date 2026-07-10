import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 text-gray-400 ${className}`}
    >
      {icon}
      <span className="text-xs">{title}</span>
      {description ? (
        <span className="px-4 text-center text-[10px] leading-tight text-gray-300">
          {description}
        </span>
      ) : null}
    </div>
  );
}
