export default function Footer() {
    return (
        <footer className="border-t border-[#DFD8CC] bg-[#EFEAE0]/50 py-14 text-xs text-[#6B655B]">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
                <div>
                    <p className="font-serif-editorial text-2xl tracking-[0.2em] text-[#1F1D1A] uppercase">
                        Orlog
                    </p>
                    <p className="mt-3 max-w-xs leading-relaxed">
                        Piese mecanice și quartz alese pentru proporții curate, materiale durabile
                        și întreținere ușoară.
                    </p>
                </div>

                <div>
                    <p className="tracking-[0.14em] text-[#1F1D1A] uppercase">Showroom</p>
                    <p className="mt-3 leading-relaxed">
                        Str. Benjamin Franklin 14, București
                        <br />
                        Marți – Sâmbătă, 11:00 – 19:00
                    </p>
                </div>

                <div>
                    <p className="tracking-[0.14em] text-[#1F1D1A] uppercase">Contact</p>
                    <p className="mt-3 leading-relaxed">
                        contact@orlog.test
                        <br />
                        +40 722 000 114
                    </p>
                </div>
            </div>

            <div className="mx-auto mt-10 max-w-6xl border-t border-[#DFD8CC] px-6 pt-6 text-[11px] text-[#8A8174]">
                © {new Date().getFullYear()} Orlog. Proiect academic full-stack.
            </div>
        </footer>
    );
}
