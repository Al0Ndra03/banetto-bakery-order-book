import { createServerFn } from '@tanstack/react-start';
import { orderSchema } from './bakery';

export const submitOrder = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    // Public, insert-only intake: never accept ids, references or database operations from visitors.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const reference = `BAN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const { error } = await supabaseAdmin.from('order_requests').insert({ ...data, reference });
    if (error) return { ok: false as const, message: 'No pudimos guardar tu solicitud. Inténtalo nuevamente o llámanos.' };
    return { ok: true as const, reference };
  });