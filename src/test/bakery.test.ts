import { describe, expect, it } from 'vitest';
import { orderSchema, products, requestTypes } from '@/lib/bakery';
const valid = { full_name: 'María Castillo', phone: '3316956913', request_type: 'Pedido para recoger', message: 'Dos hogazas', collection_date: '2026-12-01' };
describe('Bakery prices', () => {
 const prices = [['Cruasán de Almendra',65],['Hogaza de Masa Madre',110],['Rol de Canela y Cardamomo',60],['Galleta de Almendra',45],['Quiche Casero',85],['Capuchino',60],['Café con Almendras',68],['Dirty Chai',75],['Matcha Latte',70],['Café Americano',48]] as const;
 for (const [name,price] of prices) it(`${name} costs ${price} MXN`, () => expect(products.find(p => p.name === name)?.price).toBe(price));
});
describe('Order validation', () => {
 for (const field of ['full_name','phone','request_type','message','collection_date']) it(`requires ${field}`, () => expect(orderSchema.safeParse({ ...valid,[field]: '' }).success).toBe(false));
 for (const type of requestTypes) it(`accepts ${type}`, () => expect(orderSchema.safeParse({ ...valid,request_type: type }).success).toBe(true));
 it('rejects invalid phone', () => expect(orderSchema.safeParse({ ...valid,phone: 'abcdefghij' }).success).toBe(false));
 it('rejects invalid date', () => expect(orderSchema.safeParse({ ...valid,collection_date: '2026-02-30' }).success).toBe(false));
 it('rejects overlong message', () => expect(orderSchema.safeParse({ ...valid,message: 'a'.repeat(1001) }).success).toBe(false));
});
