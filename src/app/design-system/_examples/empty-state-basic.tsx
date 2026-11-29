import { Button, EmptyState } from '@/design-system';

export default function EmptyStateBasic() {
  return (
    <EmptyState
      title="No customers match these filters"
      action={<Button variant="secondary">Clear filters</Button>}
    >
      Try a shorter search.
    </EmptyState>
  );
}
