'use client';

import { Button, ErrorState, Skeleton } from '@/design-system';
import { Scenario, useSimulatedRequest, useStore } from './store';

/**
 * Shows a screen once its pretend data has arrived, with a placeholder while
 * it loads and a message if it fails.
 */
export function Loaded({
  children,
}: {
  children: React.ReactNode;
}): React.ReactNode {
  const { scenario, setScenario } = useStore();
  const { shown, pending } = useSimulatedRequest<Scenario>(scenario);

  return (
    <div
      aria-busy={pending}
      className={pending && shown ? 'opacity-50' : undefined}
    >
      {!shown ? (
        <div className="space-y-4">
          <p className="sr-only" role="status">
            Loading
          </p>
          <Skeleton className="h-28" />
          <Skeleton className="h-80" />
        </div>
      ) : shown === 'error' ? (
        <ErrorState
          title="We couldn’t load this data"
          action={
            <Button variant="secondary" onClick={() => setScenario('sample')}>
              Try again
            </Button>
          }
        >
          This is a simulated error. In a real product, check your connection
          and try again.
        </ErrorState>
      ) : (
        children
      )}
    </div>
  );
}
