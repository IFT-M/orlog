import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { api, formatPrice } from '../lib/api';
import { useCart } from '../context/CartContext';

const INITIAL_FORM = {
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
    city: '',
    notes: '',
};

export default function CheckoutForm({ onBack, onOrderPlaced }) {
    const { items, total, subtotal, shippingCost, clearCart } = useCart();
    const [form, setForm] = useState(INITIAL_FORM);
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [order, setOrder] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (fieldErrors[name]) {
            setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrorMsg('');
        setFieldErrors({});

        try {
            const response = await api.createOrder({
                ...form,
                items: items.map((entry) => ({
                    watch_id: entry.watch.id,
                    quantity: entry.quantity,
                })),
            });
            setOrder(response.data);
            clearCart();
            onOrderPlaced?.();
        } catch (err) {
            setErrorMsg(err.message);
            setFieldErrors(err.errors || {});
        } finally {
            setSubmitting(false);
        }
    };

    if (order) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <CheckCircle2 className="h-11 w-11 stroke-[1.3] text-[#9A7B4F]" />
                <h3 className="mt-4 font-serif-editorial text-3xl text-[#1F1D1A]">
                    Comandă confirmată
                </h3>
                <p className="mt-2 text-xs tracking-[0.16em] text-[#7A7267] uppercase">
                    {order.order_number}
                </p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5C564E]">
                    Mulțumim, {order.customer_name}. Vei primi detaliile de livrare pe{' '}
                    <span className="text-[#1F1D1A]">{order.customer_email}</span>.
                </p>
                <div className="mt-6 w-full border-y border-[#DFD8CC] py-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-[#6B655B]">Total de plată</span>
                        <span className="font-medium text-[#1F1D1A]">{formatPrice(order.total)}</span>
                    </div>
                </div>
            </div>
        );
    }

    const inputClass =
        'w-full border border-[#CFC6B8] bg-transparent px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#9A9184] focus:border-[#1F1D1A] focus:outline-none';

    return (
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto p-6">
            <button
                type="button"
                onClick={onBack}
                className="mb-5 flex items-center gap-1.5 text-xs tracking-[0.12em] text-[#6B655B] uppercase hover:text-[#1F1D1A]"
            >
                <ArrowLeft className="h-3.5 w-3.5" />
                Înapoi la coș
            </button>

            {errorMsg && (
                <div className="mb-4 border border-[#9E3A32]/30 bg-[#9E3A32]/5 px-3.5 py-2.5 text-xs text-[#8C2F27]">
                    {errorMsg}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="mb-1 block text-[11px] tracking-[0.12em] text-[#6B655B] uppercase">
                        Nume complet
                    </label>
                    <input
                        name="customer_name"
                        value={form.customer_name}
                        onChange={handleChange}
                        required
                        placeholder="Elena Ionescu"
                        className={inputClass}
                    />
                    {fieldErrors.customer_name && (
                        <p className="mt-1 text-xs text-[#8C2F27]">{fieldErrors.customer_name[0]}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-[11px] tracking-[0.12em] text-[#6B655B] uppercase">
                            Email
                        </label>
                        <input
                            type="email"
                            name="customer_email"
                            value={form.customer_email}
                            onChange={handleChange}
                            required
                            placeholder="elena@exemplu.ro"
                            className={inputClass}
                        />
                        {fieldErrors.customer_email && (
                            <p className="mt-1 text-xs text-[#8C2F27]">{fieldErrors.customer_email[0]}</p>
                        )}
                    </div>
                    <div>
                        <label className="mb-1 block text-[11px] tracking-[0.12em] text-[#6B655B] uppercase">
                            Telefon
                        </label>
                        <input
                            name="customer_phone"
                            value={form.customer_phone}
                            onChange={handleChange}
                            required
                            placeholder="0722 123 456"
                            className={inputClass}
                        />
                        {fieldErrors.customer_phone && (
                            <p className="mt-1 text-xs text-[#8C2F27]">{fieldErrors.customer_phone[0]}</p>
                        )}
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-[11px] tracking-[0.12em] text-[#6B655B] uppercase">
                        Adresă de livrare
                    </label>
                    <input
                        name="shipping_address"
                        value={form.shipping_address}
                        onChange={handleChange}
                        required
                        placeholder="Str. Aviatorilor nr. 14, ap. 3"
                        className={inputClass}
                    />
                    {fieldErrors.shipping_address && (
                        <p className="mt-1 text-xs text-[#8C2F27]">{fieldErrors.shipping_address[0]}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-[11px] tracking-[0.12em] text-[#6B655B] uppercase">
                        Oraș
                    </label>
                    <input
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        required
                        placeholder="București"
                        className={inputClass}
                    />
                    {fieldErrors.city && (
                        <p className="mt-1 text-xs text-[#8C2F27]">{fieldErrors.city[0]}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-[11px] tracking-[0.12em] text-[#6B655B] uppercase">
                        Observații (opțional)
                    </label>
                    <textarea
                        name="notes"
                        rows="2"
                        value={form.notes}
                        onChange={handleChange}
                        placeholder="Interval preferat de livrare"
                        className={inputClass}
                    />
                </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-[#DFD8CC] pt-4 text-xs">
                <div className="flex justify-between text-[#6B655B]">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6B655B]">
                    <span>Curier asigurat</span>
                    <span>{shippingCost === 0 ? 'Gratuit' : formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-medium text-[#1F1D1A]">
                    <span>Total (ramburs la livrare)</span>
                    <span>{formatPrice(total)}</span>
                </div>
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full bg-[#1F1D1A] py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] uppercase transition hover:bg-[#9A7B4F] disabled:opacity-50"
            >
                {submitting ? 'Se trimite comanda...' : 'Plasează comanda'}
            </button>
        </form>
    );
}
