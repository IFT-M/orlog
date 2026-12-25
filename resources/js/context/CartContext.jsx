import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'orlog_cart_v1';
const FREE_SHIPPING_THRESHOLD = 2500;
const SHIPPING_FEE = 35;

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // Safari private mode / quota exceeded
        }
    }, [items]);

    const addItem = (watch, quantity = 1) => {
        if (watch.stock <= 0) return;

        setItems((prev) => {
            const existing = prev.find((i) => i.watch.id === watch.id);
            if (existing) {
                return prev.map((i) =>
                    i.watch.id === watch.id
                        ? { ...i, quantity: Math.min(watch.stock, i.quantity + quantity) }
                        : i
                );
            }
            return [...prev, { watch, quantity: Math.min(watch.stock, quantity) }];
        });
    };

    const updateQuantity = (watchId, nextQty) => {
        setItems((prev) =>
            prev
                .map((i) => {
                    if (i.watch.id !== watchId) return i;
                    const clamped = Math.min(i.watch.stock, nextQty);
                    return clamped > 0 ? { ...i, quantity: clamped } : null;
                })
                .filter(Boolean)
        );
    };

    const removeItem = (watchId) => {
        setItems((prev) => prev.filter((i) => i.watch.id !== watchId));
    };

    const clearCart = () => setItems([]);

    const summary = useMemo(() => {
        const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
        const subtotal = items.reduce((sum, i) => sum + i.watch.price * i.quantity, 0);
        const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
        return {
            totalItems,
            subtotal,
            shippingCost,
            total: subtotal + shippingCost,
            freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        };
    }, [items]);

    return (
        <CartContext.Provider
            value={{ items, addItem, updateQuantity, removeItem, clearCart, ...summary }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart trebuie folosit în interiorul CartProvider');
    return ctx;
}
