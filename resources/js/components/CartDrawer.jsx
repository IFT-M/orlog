import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/api';
import CheckoutForm from './CheckoutForm';

export default function CartDrawer({ open, onClose, onOrderPlaced }) {
    const {
        items,
        subtotal,
        shippingCost,
        total,
        freeShippingThreshold,
        updateQuantity,
        removeItem,
    } = useCart();
    const [checkoutMode, setCheckoutMode] = useState(false);

    useEffect(() => {
        if (!open) {
            const timer = setTimeout(() => setCheckoutMode(false), 200);
            return () => clearTimeout(timer);
        }
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end bg-[#1F1D1A]/45 backdrop-blur-[2px]"
            onClick={onClose}
        >
            <aside
                className="flex h-full w-full max-w-md flex-col bg-[#F7F4EE] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-[#DFD8CC] px-6 py-5">
                    <h2 className="font-serif-editorial text-2xl text-[#1F1D1A]">
                        {checkoutMode ? 'Finalizare comandă' : 'Coșul tău'}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Închide coșul"
                        className="p-1 text-[#6B655B] transition hover:text-[#1F1D1A]"
                    >
                        <X className="h-5 w-5 stroke-[1.5]" />
                    </button>
                </div>

                {checkoutMode ? (
                    <CheckoutForm
                        onBack={() => setCheckoutMode(false)}
                        onOrderPlaced={onOrderPlaced}
                    />
                ) : items.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                        <p className="font-serif-editorial text-2xl text-[#1F1D1A]">
                            Coșul este gol
                        </p>
                        <p className="mt-2 text-sm text-[#6B655B]">
                            Explorează colecția pentru a alege un model.
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="mt-6 border border-[#1F1D1A] px-6 py-2.5 text-xs tracking-[0.14em] uppercase transition hover:bg-[#1F1D1A] hover:text-[#F7F4EE]"
                        >
                            Înapoi la catalog
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 divide-y divide-[#DFD8CC] overflow-y-auto px-6">
                            {items.map(({ watch, quantity }) => (
                                <div key={watch.id} className="flex gap-4 py-5">
                                    <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#ECE6DB]">
                                        {watch.image_url && (
                                            <img
                                                src={watch.image_url}
                                                alt={watch.name}
                                                className="h-full w-full object-cover"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />
                                        )}
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <p className="text-[10px] tracking-[0.14em] text-[#7A7267] uppercase">
                                                    {watch.brand}
                                                </p>
                                                <h3 className="font-serif-editorial text-lg leading-tight text-[#1F1D1A]">
                                                    {watch.name}
                                                </h3>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(watch.id)}
                                                aria-label="Elimină"
                                                className="text-[#8A8174] hover:text-[#8C2F27]"
                                            >
                                                <Trash2 className="h-4 w-4 stroke-[1.4]" />
                                            </button>
                                        </div>

                                        <div className="mt-3 flex items-center justify-between">
                                            <div className="flex items-center border border-[#CFC6B8]">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(watch.id, quantity - 1)}
                                                    className="px-2 py-1 hover:bg-[#ECE6DB]"
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </button>
                                                <span className="w-7 text-center text-xs">{quantity}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(watch.id, quantity + 1)}
                                                    className="px-2 py-1 hover:bg-[#ECE6DB]"
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </button>
                                            </div>
                                            <span className="text-sm text-[#1F1D1A]">
                                                {formatPrice(watch.price * quantity)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-[#DFD8CC] bg-[#EFEAE0]/60 px-6 py-5">
                            {subtotal < freeShippingThreshold && (
                                <p className="mb-3 text-xs text-[#6B655B]">
                                    Încă {formatPrice(freeShippingThreshold - subtotal)} până la transport gratuit.
                                </p>
                            )}
                            <div className="space-y-1.5 text-xs">
                                <div className="flex justify-between text-[#6B655B]">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-[#6B655B]">
                                    <span>Transport</span>
                                    <span>{shippingCost === 0 ? 'Gratuit' : formatPrice(shippingCost)}</span>
                                </div>
                                <div className="flex justify-between pt-2 text-sm font-medium text-[#1F1D1A]">
                                    <span>Total</span>
                                    <span>{formatPrice(total)}</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setCheckoutMode(true)}
                                className="mt-5 w-full bg-[#1F1D1A] py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] uppercase transition hover:bg-[#9A7B4F]"
                            >
                                Continuă către comandă
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}
