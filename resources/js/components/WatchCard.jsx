import { useState } from 'react';
import { formatPrice } from '../lib/api';

function DialPlaceholder({ reference }) {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#ECE6DB] text-[#8F877A]">
            <svg
                viewBox="0 0 120 120"
                className="h-24 w-24 stroke-current opacity-65"
                fill="none"
                strokeWidth="1.2"
            >
                <circle cx="60" cy="60" r="40" />
                <circle cx="60" cy="60" r="35" strokeDasharray="1 7.2" strokeLinecap="round" />
                <line x1="60" y1="60" x2="60" y2="38" />
                <line x1="60" y1="60" x2="77" y2="66" />
                <circle cx="60" cy="60" r="2.2" fill="currentColor" />
            </svg>
            <span className="mt-3 text-[10px] tracking-[0.2em] uppercase">{reference}</span>
        </div>
    );
}

export default function WatchCard({ watch, onSelect, onQuickAdd }) {
    const [imgError, setImgError] = useState(false);

    return (
        <article className="group flex flex-col border-b border-[#DFD8CC] pb-6">
            <button
                type="button"
                onClick={() => onSelect(watch)}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE6DB] text-left"
            >
                {watch.image_url && !imgError ? (
                    <img
                        src={watch.image_url}
                        alt={watch.name}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                    />
                ) : (
                    <DialPlaceholder reference={watch.reference_code} />
                )}

                {watch.stock === 0 && (
                    <span className="absolute top-3 left-3 bg-[#1F1D1A] px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#F7F4EE] uppercase">
                        Stoc epuizat
                    </span>
                )}

                {watch.stock > 0 && watch.stock <= 3 && (
                    <span className="absolute top-3 left-3 bg-[#F7F4EE]/92 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#9A7B4F] uppercase">
                        Ultimele {watch.stock} buc.
                    </span>
                )}
            </button>

            <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="text-[11px] tracking-[0.14em] text-[#7A7267] uppercase">
                    {watch.brand} · {watch.case_diameter_mm} mm
                </p>
                <span className="text-[11px] text-[#8A8174]">{watch.category?.name}</span>
            </div>

            <button
                type="button"
                onClick={() => onSelect(watch)}
                className="mt-1 text-left font-serif-editorial text-2xl leading-snug text-[#1F1D1A] transition hover:text-[#9A7B4F]"
            >
                {watch.name}
            </button>

            <p className="mt-1 text-xs text-[#6B655B]">{watch.movement}</p>

            <div className="mt-4 flex items-center justify-between pt-2">
                <span className="text-sm font-medium tracking-wide text-[#1F1D1A]">
                    {formatPrice(watch.price)}
                </span>

                <button
                    type="button"
                    disabled={watch.stock === 0}
                    onClick={() => onQuickAdd(watch)}
                    className="border-b border-[#1F1D1A] pb-0.5 text-[11px] tracking-[0.14em] text-[#1F1D1A] uppercase transition hover:border-[#9A7B4F] hover:text-[#9A7B4F] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Adaugă în coș
                </button>
            </div>
        </article>
    );
}
