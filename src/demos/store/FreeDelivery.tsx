import { FREE_DELIVERY, money } from './products';

/** How near an order is to free delivery. */
export function FreeDelivery({ total }: { total: number }) {
  const left = FREE_DELIVERY - total;
  return (
    <div className="mt-4">
      <p className="text-sm">
        {left > 0
          ? `Add ${money(left)} more for free standard delivery.`
          : 'Standard delivery is free on this order.'}
      </p>
      <div aria-hidden="true" className="mt-2 h-2 rounded-full bg-border">
        <div
          className="meter h-full rounded-full"
          style={{ width: `${Math.min(total / FREE_DELIVERY, 1) * 100}%` }}
        />
      </div>
    </div>
  );
}
