import type { OrderInput } from '@/lib/bakery';

export const ORDER_STORAGE_KEY = 'banetto:order-requests';

export type StoredOrder = OrderInput & {
  reference: string;
  created_at: string;
};

export function readLocalOrders(): StoredOrder[] {
  const raw = localStorage.getItem(ORDER_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed as StoredOrder[] : [];
  } catch {
    return [];
  }
}

export function saveOrderLocally(order: OrderInput): StoredOrder {
  const saved: StoredOrder = {
    ...order,
    reference: `BAN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    created_at: new Date().toISOString(),
  };
  const orders = [...readLocalOrders(), saved];
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
  return saved;
}
