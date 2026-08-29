import React from 'react';
import { Spinner } from './Spinner';
import { cn } from '@/utils/cn';

interface LoadingStateProps {
  message?: string;
  fullPage?: boolean;
  className?: string;
}

export const LoadingState = ({ message = "Loading...", fullPage = false, className }: LoadingStateProps) => {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center",
      fullPage ? "min-h-[60vh]" : "py-12",
      className
    )}>
      <Spinner size="lg" className="mb-4" />
      {message && <p className="text-slate-500 font-medium animate-pulse">{message}</p>}
    </div>
  );
};
