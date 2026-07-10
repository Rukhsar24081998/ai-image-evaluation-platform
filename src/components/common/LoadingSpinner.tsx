import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  className?: string;
}

export function LoadingSpinner({ size = 20, className = "" }: LoadingSpinnerProps) {
  return (
    <Loader2
      className={`animate-spin text-gray-300 ${className}`}
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  );
}
