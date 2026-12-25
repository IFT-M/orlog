import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Search, ShieldCheck, Truck, Watch as WatchIcon } from 'lucide-react';
import { api } from './lib/api';
import { useCart } from './context/CartContext';
import Header from './components/Header';
import WatchCard from './components/WatchCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CartProvider } from './context/CartContext';

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <CartProvider>
            <App />
        </CartProvider>
    </StrictMode>
);
export default function App() {
    const { addItem } = useCart();
    const [categories, setCategories] = useState([]);
    const [watches, setWatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [activeCategory, setActiveCategory] = useState('all');
    const [searchInput, setSearchInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [sort, setSort] = useState('featured');

    const [selectedWatch, setSelectedWatch] = useState(null);
    const [cartOpen, setCartOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setSearchQuery(searchInput.trim()), 250);
        return () => clearTimeout(timer);
    }, [searchInput]);

    useEffect(() => {
        api.getCategories()
            .then((res) => setCategories(res.data || []))
            .catch(() => {});
    }, []);

    const loadWatches = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getWatches({
                category: activeCategory,
                search: searchQuery,
                sort,
            });
            setWatches(res.data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [activeCategory, searchQuery, sort]);

    useEffect(() => {
        loadWatches();
    }, [loadWatches]);

    const handleAdd = (watch, qty = 1) => {
        addItem(watch, qty);
        setCartOpen(true);
    };

    return (
        <div id="top" className="min-h-screen bg-[#F7F4EE] text-[#1F1D1A]">
            <Header onOpenCart={() => setCartOpen(true)} />

            <main>
                <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
                    <div className="grid items-end gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <p className="text-[11px] tracking-[0.22em] text-[#9A7B4F] uppercase">
                                Selecție 2026
                            </p>
                            <h1 className="mt-4 font-serif-editorial text-5xl leading-[1.06] font-normal text-[#1F1D1A] sm:text-6xl md:text-7xl">
                                Ceasuri gândite să <em className="italic">rămână</em> pe încheietură.
                            </h1>
                            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#5C564E] md:text-base">
                                Colecție curatoriată de ceasuri automate, clasice și de scufundare,
                                din oțel 316L, bronz și piele naturală. Verificate individual înainte
                                de livrare.
                            </p>
                            <div className="mt-9 flex flex-wrap items-center gap-6">
                                <a
                                    href="#colectie"
                                    className="inline-flex items-center gap-2.5 bg-[#1F1D1A] px-7 py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] uppercase transition hover:bg-[#9A7B4F]"
                                >
                                    Explorează colecția
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </a>
                                <a
                                    href="#atelier"
                                    className="border-b border-[#8A8174] pb-1 text-xs tracking-[0.14em] text-[#5C564E] uppercase transition hover:border-[#1F1D1A] hover:text-[#1F1D1A]"
                                >
                                    Despre atelier
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="border border-[#DFD8CC] bg-[#EFEAE0] p-8 md:p-10">
                                <p className="text-[10px] tracking-[0.2em] text-[#7A7267] uppercase">
                                    Model evidențiat
                                </p>
                                <p className="mt-3 font-serif-editorial text-3xl text-[#1F1D1A]">
                                    Sorel 38 Champagne
                                </p>
                                <p className="mt-2 text-xs leading-relaxed text-[#5C564E]">
                                    Profil subțire de 8.2 mm, mecanism Miyota 9015 și curea din piele
                                    vițel lucrată manual.
                                </p>
                                <div className="mt-6 flex items-center justify-between border-t border-[#CFC6B8] pt-4 text-xs">
                                    <span className="tracking-[0.12em] text-[#7A7267] uppercase">
                                        Ref. ORL-0101
                                    </span>
                                    <span className="font-medium text-[#1F1D1A]">2.890 lei</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="servicii"
                    className="border-y border-[#DFD8CC] bg-[#EFEAE0]/45"
                >
                    <div className="mx-auto grid max-w-6xl divide-y divide-[#DFD8CC] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                        <div className="flex items-start gap-4 py-7 sm:pr-8">
                            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.3] text-[#9A7B4F]" />
                            <div>
                                <p className="text-xs tracking-[0.12em] text-[#1F1D1A] uppercase">
                                    Garanție 24 luni
                                </p>
                                <p className="mt-1 text-xs text-[#6B655B]">
                                    Service intern pentru calibrare și etanșeitate.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 py-7 sm:px-8">
                            <Truck className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.3] text-[#9A7B4F]" />
                            <div>
                                <p className="text-xs tracking-[0.12em] text-[#1F1D1A] uppercase">
                                    Transport asigurat
                                </p>
                                <p className="mt-1 text-xs text-[#6B655B]">
                                    Gratuit la comenzi de peste 2.500 lei oriunde în țară.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 py-7 sm:pl-8">
                            <WatchIcon className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.3] text-[#9A7B4F]" />
                            <div>
                                <p className="text-xs tracking-[0.12em] text-[#1F1D1A] uppercase">
                                    Cutie din lemn și act de origine
                                </p>
                                <p className="mt-1 text-xs text-[#6B655B]">
                                    Fiecare exemplar este verificat și sigilat înainte de expediere.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="colectie" className="mx-auto max-w-6xl px-6 py-20">
                    <div className="flex flex-col justify-between gap-6 border-b border-[#DFD8CC] pb-6 md:flex-row md:items-end">
                        <div>
                            <p className="text-[11px] tracking-[0.2em] text-[#9A7B4F] uppercase">
                                Catalog
                            </p>
                            <h2 className="mt-2 font-serif-editorial text-4xl text-[#1F1D1A]">
                                Modele disponibile
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="relative">
                                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8174]" />
                                <input
                                    type="search"
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    placeholder="Caută model sau referință"
                                    className="w-full border border-[#CFC6B8] bg-transparent py-2 pr-3 pl-9 text-xs text-[#1F1D1A] placeholder:text-[#9A9184] focus:border-[#1F1D1A] focus:outline-none sm:w-56"
                                />
                            </div>

                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="border border-[#CFC6B8] bg-[#F7F4EE] px-3 py-2 text-xs text-[#1F1D1A] focus:border-[#1F1D1A] focus:outline-none"
                            >
                                <option value="featured">Recomandate</option>
                                <option value="price_asc">Preț: crescător</option>
                                <option value="price_desc">Preț: descrescător</option>
                            </select>
                        </div>
                    </div>

                    <div className="no-scrollbar mt-6 flex gap-6 overflow-x-auto pb-2 text-xs tracking-[0.14em] uppercase">
                        <button
                            type="button"
                            onClick={() => setActiveCategory('all')}
                            className={`shrink-0 border-b pb-1.5 transition ${
                                activeCategory === 'all'
                                    ? 'border-[#1F1D1A] text-[#1F1D1A]'
                                    : 'border-transparent text-[#7A7267] hover:text-[#1F1D1A]'
                            }`}
                        >
                            Toate
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCategory(cat.slug)}
                                className={`shrink-0 border-b pb-1.5 transition ${
                                    activeCategory === cat.slug
                                        ? 'border-[#1F1D1A] text-[#1F1D1A]'
                                        : 'border-transparent text-[#7A7267] hover:text-[#1F1D1A]'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {error && (
                        <div className="mt-8 border border-[#9E3A32]/30 bg-[#9E3A32]/5 p-4 text-sm text-[#8C2F27]">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, idx) => (
                                <div key={idx} className="animate-pulse">
                                    <div className="aspect-[4/5] bg-[#EAE3D6]" />
                                    <div className="mt-4 h-3 w-24 bg-[#EAE3D6]" />
                                    <div className="mt-2 h-6 w-48 bg-[#EAE3D6]" />
                                </div>
                            ))}
                        </div>
                    ) : watches.length === 0 ? (
                        <div className="py-20 text-center">
                            <p className="font-serif-editorial text-2xl text-[#1F1D1A]">
                                Niciun ceas nu corespunde căutării.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setActiveCategory('all');
                                    setSearchInput('');
                                }}
                                className="mt-4 border-b border-[#1F1D1A] pb-0.5 text-xs tracking-[0.14em] uppercase"
                            >
                                Resetează filtrele
                            </button>
                        </div>
                    ) : (
                        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {watches.map((watch) => (
                                <WatchCard
                                    key={watch.id}
                                    watch={watch}
                                    onSelect={setSelectedWatch}
                                    onQuickAdd={(w) => handleAdd(w, 1)}
                                />
                            ))}
                        </div>
                    )}
                </section>

                <section
                    id="atelier"
                    className="border-t border-[#DFD8CC] bg-[#1F1D1A] py-20 text-[#EFEAE0]"
                >
                    <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2 md:items-center">
                        <div>
                            <p className="text-[11px] tracking-[0.2em] text-[#C4A673] uppercase">
                                Filosofie
                            </p>
                            <h2 className="mt-3 font-serif-editorial text-4xl leading-tight">
                                Proporții temperate, fără logosuri stridente.
                            </h2>
                        </div>
                        <p className="text-sm leading-relaxed text-[#CFC6B8]">
                            Selectăm doar carcase între 36 și 42 mm, geamuri safir cu strat
                            antireflex și mecanisme documentate, ușor de servisat de orice
                            ceasornicar bun în deceniile care urmează.
                        </p>
                    </div>
                </section>
            </main>

            <Footer />

            <ProductModal
                watch={selectedWatch}
                onClose={() => setSelectedWatch(null)}
                onAdd={handleAdd}
            />

            <CartDrawer
                open={cartOpen}
                onClose={() => setCartOpen(false)}
                onOrderPlaced={loadWatches}
            />
        </div>
    );
}
