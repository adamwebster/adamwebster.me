import { Card } from '@/design-system';

export default function CardBasic() {
  return (
    <Card as="section" title="Newest signups">
      <p className="text-muted">Groups related content.</p>
      <Card tone="inset" className="mt-4">
        An inset card
      </Card>
    </Card>
  );
}
