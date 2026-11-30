import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { orderSchema, requestTypes, todayISO, type OrderInput } from '@/lib/bakery';
import { saveOrderLocally } from '@/lib/order-storage';

export function OrderForm({ selectedProduct }: { selectedProduct: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<{ order: OrderInput; reference: string } | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = orderSchema.safeParse(fields);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }

    setErrors({});
    try {
      const saved = saveOrderLocally(parsed.data);
      setConfirmation({ order: parsed.data, reference: saved.reference });
    } catch {
      setErrors({ form: 'No pudimos guardar tu pedido en este navegador. Revisa que el almacenamiento esté disponible e inténtalo de nuevo.' });
    }
  }

  if (confirmation) return <div className="order-confirmation" role="status">
    <span className="confirmation-icon"><Check /></span><p className="eyebrow">{confirmation.reference}</p>
    <h3>¡Pedido guardado!</h3><p>Gracias, {confirmation.order.full_name}. Tu solicitud quedó guardada en este navegador.</p>
    <dl><dt>Solicitud</dt><dd>{confirmation.order.request_type}</dd><dt>Producto o mensaje</dt><dd>{confirmation.order.message}</dd><dt>Fecha de recolección</dt><dd>{confirmation.order.collection_date}</dd><dt>Teléfono / WhatsApp</dt><dd>{confirmation.order.phone}</dd></dl>
    <p className="small-note">Este pedido no se envió por internet. Presenta el folio a la panadería para confirmar disponibilidad.</p>
    <Button variant="bakery" onClick={() => setConfirmation(null)}><RotateCcw /> Hacer otro pedido</Button>
  </div>;

  return <form className="order-form" onSubmit={submit} noValidate>
    <div className="form-grid">
      <label>Nombre completo<input name="full_name" autoComplete="name" maxLength={100} placeholder="Tu nombre" aria-invalid={Boolean(errors['full_name'])} required />{errors['full_name'] && <span className="field-error">{errors['full_name']}</span>}</label>
      <label>Teléfono / WhatsApp<input name="phone" type="tel" autoComplete="tel" maxLength={25} placeholder="33 1234 5678" aria-invalid={Boolean(errors['phone'])} required />{errors['phone'] && <span className="field-error">{errors['phone']}</span>}</label>
      <label>Tipo de solicitud<select name="request_type" defaultValue="" required aria-invalid={Boolean(errors['request_type'])}><option value="" disabled>Selecciona una opción</option>{requestTypes.map(t => <option key={t}>{t}</option>)}</select>{errors['request_type'] && <span className="field-error">{errors['request_type']}</span>}</label>
      <label>Fecha de recolección<input name="collection_date" type="date" min={todayISO()} required aria-invalid={Boolean(errors['collection_date'])} />{errors['collection_date'] && <span className="field-error">{errors['collection_date']}</span>}</label>
    </div>
    <label>Producto o mensaje<textarea key={selectedProduct} name="message" defaultValue={selectedProduct ? `Me gustaría encargar: ${selectedProduct}` : ''} maxLength={1000} rows={4} placeholder="Cuéntanos qué se te antoja, la cantidad o los detalles de tu evento…" required aria-invalid={Boolean(errors['message'])} />{errors['message'] && <span className="field-error">{errors['message']}</span>}</label>
    {errors['form'] && <p className="field-error" role="alert">{errors['form']}</p>}
    <Button variant="bakery" size="lg" type="submit"><ArrowUpRight />Guardar pedido</Button>
    <p className="small-note">Tu pedido se guardará únicamente en este navegador; no se enviará por internet.</p>
  </form>;
}
