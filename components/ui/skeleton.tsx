import { cn } from '@/lib/utils';

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50', className)}
      {...props}
    />
  );
}

export { Skeleton };
