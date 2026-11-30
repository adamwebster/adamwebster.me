import { Card } from '@/design-system';

export default function CardFlush() {
  return (
    <Card flush className="max-w-xs overflow-hidden">
      <div className="h-28 bg-accent/20" />
      <p className="p-4">The picture reaches the edges.</p>
    </Card>
  );
}
