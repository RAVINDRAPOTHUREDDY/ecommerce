import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';


export default function App() {
    const [cart, setCart] = useState([]);


    return (
        <div className="app">
            <header>
                <h1>My Shop</h1>
            </header>
            <main>
                <ProductList cart={cart} setCart={setCart} />
                <Cart cart={cart} setCart={setCart} />
            </main>
        </div>
    );
}