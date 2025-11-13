import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api';
import ProductCard from './ProductCard';


export default function ProductList({ cart, setCart }) {
    const [products, setProducts] = useState([]);
    useEffect(() => { fetchProducts().then(setProducts).catch(e => console.error(e)) }, []);


    return (
        <section className="product-list">
            {products.map(p => (
                <ProductCard key={p.id} product={p} cart={cart} setCart={setCart} />
            ))}
        </section>
    );
}