import React, { useContext } from 'react';
import { Link } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import ProductCard from '../components/ProductCard';
import '../styles/screens.css';

export default function HomeScreen() {
    const { products, totalWeight, totalValue, totalQuantity, searchTerm } = useContext(InventoryContext);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="home-screen">
            <div className="stats-panel">
                <p>Tipos de Artículos: <strong>{products.length}</strong></p>
                <p>Unidades Totales: <strong>{totalQuantity}</strong></p>
                <p>Peso Total: <strong>{totalWeight.toFixed(2)} kg</strong></p>
                <p>Valor en Stock: <strong>${totalValue.toLocaleString()}</strong></p>
            </div>

            <div className="action-bar-right">
                <Link to="/add" className="submit-btn auto-width">
                    + Agregar Nuevo Producto
                </Link>
            </div>

            <div className="product-list">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="empty-state">
                        <h3>No se encontraron productos para "{searchTerm}"</h3>
                    </div>
                )}
            </div>
        </div>
    );
}