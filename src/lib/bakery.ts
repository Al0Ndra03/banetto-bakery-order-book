import { z } from 'zod';

export const products = [
  { name: 'Cruasán de Almendra', price: 65, category: 'bakery', description: 'Capas crujientes, crema y almendras tostadas.', photo: 'almond' },
  { name: 'Hogaza de Masa Madre', price: 110, category: 'bakery', description: 'Corteza dorada, miga suave y fermentación natural.', photo: 'loaf' },
  { name: 'Rol de Canela y Cardamomo', price: 60, category: 'bakery', description: 'Un abrazo de especias en cada bocado.', photo: 'roll' },
  { name: 'Galleta de Almendra', price: 45, category: 'bakery', description: 'Delicada, dorada y llena de almendras.', photo: 'cookie' },
  { name: 'Quiche Casero', price: 85, category: 'bakery', description: 'Masa crujiente y un delicioso relleno salado.', photo: 'quiche' },
  { name: 'Capuchino', price: 60, category: 'coffee', description: 'Espresso y leche con una espuma sedosa.', photo: 'coffee' },
  { name: 'Café con Almendras', price: 68, category: 'coffee', description: 'Nuestro café con un suave toque de almendra.', photo: 'coffee' },
  { name: 'Dirty Chai', price: 75, category: 'coffee', description: 'Chai especiado con un shot de espresso.', photo: 'coffee' },
  { name: 'Matcha Latte', price: 70, category: 'coffee', description: 'Matcha y leche, equilibrio en cada sorbo.', photo: 'coffee' },
  { name: 'Café Americano', price: 48, category: 'coffee', description: 'El carácter de nuestro café de especialidad.', photo: 'coffee' },
] as const;

export const requestTypes = ['Pedido para recoger', 'Encargo de hogazas', 'Evento / Catering'] as const;

/** Hoy en formato YYYY-MM-DD, en la zona horaria del visitante. */
export function todayISO(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export const orderSchema = z.object({
  full_name: z.string().trim().min(2, 'Escribe tu nombre completo.').max(100),
  phone: z.string().trim().regex(/^[+\d\s()-]{10,25}$/, 'Escribe un teléfono válido (10 a 25 caracteres).'),
  request_type: z.enum(requestTypes, { error: 'Selecciona un tipo de solicitud.' }),
  message: z.string().trim().min(3, 'Cuéntanos qué te gustaría pedir.').max(1000),
  collection_date: z.iso.date({ error: 'Selecciona una fecha válida.' }),
}).refine((order) => order.collection_date >= todayISO(), {
  path: ['collection_date'],
  message: 'La fecha de recolección no puede ser anterior a hoy.',
});
export type OrderInput = z.infer<typeof orderSchema>;