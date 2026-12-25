import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header({ onOpenCart }) {
    const { totalItems } = useCart();

    return (
        <header className="sticky top-0 z-30 border-b border-[#DFD8CC]/80 bg-[#F7F4EE]/92 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                <a
                    href="#top"
                    className="font-serif-editorial text-2xl tracking-[0.22em] text-[#1F1D1A] uppercase"
                >
                    Orlog
                </a>

                <nav className="hidden items-center gap-8 text-xs tracking-[0.14em] text-[#5C564E] uppercase md:flex">
                    <a href="#colectie" className="transition hover:text-[#1F1D1A]">
                        Colecție
                    </a>
                    <a href="#atelier" className="transition hover:text-[#1F1D1A]">
                        Atelier
                    </a>
                    <a href="#servicii" className="transition hover:text-[#1F1D1A]">
                        Garanție
                    </a>
                </nav>

                <button
                    type="button"
                    onClick={onOpenCart}
                    aria-label="Deschide coșul"
                    className="group flex items-center gap-2.5 border border-[#DFD8CC] px-3.5 py-2 text-xs tracking-[0.12em] text-[#1F1D1A] uppercase transition hover:border-[#1F1D1A]"
                >
                    <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
                    <span>Coș</span>
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1F1D1A] px-1 text-[10px] font-medium text-[#F7F4EE]">
                        {totalItems}
                    </span>
                </button>
            </div>
        </header>
    );
}
