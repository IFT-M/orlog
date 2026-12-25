import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatPrice } from '../lib/api';

export default function ProductModal({ watch, onClose, onAdd }) {
    const [qty, setQty] = useState(1);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setQty(1);
        setImgError(false);
    }, [watch?.id]);

    useEffect(() => {
        if (!watch) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [watch, onClose]);

    if (!watch) return null;

    const specs = [
        ['Referință', watch.reference_code],
        ['Mecanism', watch.movement],
        ['Diametru carcasă', `${watch.case_diameter_mm} mm`],
        ['Material carcasă', watch.case_material],
        ['Curea / brățară', watch.strap_material],
        ['Etanșeitate', watch.water_resistance],
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/55 p-4 backdrop-blur-[2px]"
            onClick={onClose}
        >
            <div
                className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#F7F4EE] md:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Închide"
                    className="absolute top-4 right-4 z-10 border border-[#DFD8CC] bg-[#F7F4EE]/90 p-2 text-[#1F1D1A] transition hover:border-[#1F1D1A]"
                >
                    <X className="h-4 w-4 stroke-[1.5]" />
                </button>

                <div className="aspect-[4/5] bg-[#ECE6DB] md:aspect-auto md:min-h-[480px]">
                    {watch.image_url && !imgError ? (
                        <img
                            src={watch.image_url}
                            alt={watch.name}
                            onError={() => setImgError(true)}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-[#8F877A]">
                            <span className="font-serif-editorial text-xl tracking-[0.18em] uppercase">
                                {watch.brand}
                            </span>
                            <span className="mt-2 text-xs tracking-[0.18em] uppercase">
                                {watch.reference_code}
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex flex-col justify-between p-7 md:p-10">
                    <div>
                        <p className="text-[11px] tracking-[0.16em] text-[#9A7B4F] uppercase">
                            {watch.category?.name} · {watch.brand}
                        </p>
                        <h2 className="mt-2 font-serif-editorial text-4xl leading-tight text-[#1F1D1A]">
                            {watch.name}
                        </h2>
                        <p className="mt-3 text-lg font-medium text-[#1F1D1A]">
                            {formatPrice(watch.price)}
                        </p>

                        <p className="mt-5 text-sm leading-relaxed text-[#5C564E]">
                            {watch.description}
                        </p>

                        <dl className="mt-6 divide-y divide-[#DFD8CC] border-y border-[#DFD8CC] text-xs">
                            {specs.map(([label, value]) => (
                                <div key={label} className="flex justify-between gap-4 py-2.5">
                                    <dt className="tracking-[0.06em] text-[#7A7267] uppercase">{label}</dt>
                                    <dd className="text-right text-[#1F1D1A]">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="mt-7">
                        <p className="mb-3 text-xs text-[#6B655B]">
                            {watch.stock > 0
                                ? `Disponibil în stoc: ${watch.stock} buc.`
                                : 'Momentan indisponibil'}
                        </p>

                        <div className="flex items-center gap-3">
                            <div className="flex items-center border border-[#CFC6B8]">
                                <button
                                    type="button"
                                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                                    className="px-3 py-3 text-[#1F1D1A] hover:bg-[#ECE6DB]"
                                    aria-label="Scade cantitatea"
                                >
                                    <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-9 text-center text-sm">{qty}</span>
                                <button
                                    type="button"
                                    onClick={() => setQty((q) => Math.min(watch.stock, q + 1))}
                                    className="px-3 py-3 text-[#1F1D1A] hover:bg-[#ECE6DB]"
                                    aria-label="Crește cantitatea"
                                >
                                    <Plus className="h-3.5 w-3.5" />
                                </button>
                            </div>

                            <button
                                type="button"
                                disabled={watch.stock === 0}
                                onClick={() => {
                                    onAdd(watch, qty);
                                    onClose();
                                }}
                                className="flex-1 bg-[#1F1D1A] px-6 py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] uppercase transition hover:bg-[#9A7B4F] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Adaugă în coș
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
