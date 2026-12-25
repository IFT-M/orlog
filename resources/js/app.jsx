import '../css/app.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CartProvider } from './context/CartContext';
import Storefront from './Storefront';

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <CartProvider>
            <Storefront />
        </CartProvider>
    </StrictMode>
);
