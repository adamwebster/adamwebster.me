import { Skeleton } from '@/design-system';

export default function SkeletonBasic() {
  return (
    <div className="space-y-2">
      <p role="status" className="text-sm text-muted">
        Loading customers
      </p>
      <Skeleton className="h-11" />
      <Skeleton className="h-11" />
      <Skeleton className="h-11 w-2/3" />
    </div>
  );
}
