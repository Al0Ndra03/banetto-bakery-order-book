import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { todayISO } from '@/lib/bakery';
import { ORDER_STORAGE_KEY, readLocalOrders, saveOrderLocally } from '@/lib/order-storage';

const values = new Map<string, string>();
const storage: Storage = {
  get length() { return values.size; },
  clear: () => values.clear(),
  getItem: (key) => values.get(key) ?? null,
  key: (index) => Array.from(values.keys())[index] ?? null,
  removeItem: (key) => { values.delete(key); },
  setItem: (key, value) => { values.set(key, String(value)); },
};

const order = {
  full_name: 'María Castillo',
  phone: '3316956913',
  request_type: 'Pedido para recoger',
  message: 'Dos hogazas',
  collection_date: todayISO(),
} as const;

describe('Local order storage', () => {
  beforeEach(() => {
    values.clear();
    vi.stubGlobal('localStorage', storage);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('saves the complete order in localStorage and returns its folio immediately', () => {
    const saved = saveOrderLocally(order);
    const raw = values.get(ORDER_STORAGE_KEY);

    expect(saved.reference).toMatch(/^BAN-[A-F0-9]{8}$/);
    expect(saved.created_at).toBe(new Date(saved.created_at).toISOString());
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw ?? '[]')).toEqual([saved]);
    expect(readLocalOrders()).toEqual([saved]);
  });

  it('keeps earlier orders when another order is saved', () => {
    const first = saveOrderLocally(order);
    const second = saveOrderLocally({ ...order, message: 'Un rol de canela' });

    expect(second.reference).not.toBe(first.reference);
    expect(readLocalOrders()).toEqual([first, second]);
  });
});
