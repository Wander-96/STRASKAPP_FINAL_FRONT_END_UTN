import React, { useContext } from 'react';
import { Link } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

export default function InventoriesScreen() {
    const { products, totalValue } = useContext(InventoryContext);

    return (
        <div className="centered-container">
            <h2 className="screen-title">Mis Inventarios</h2>

            <div className="inventories-grid">
                <Link to="/inventory" className="product-card-link">
                    <div className="product-card hub-card">
                        <div className="hub-card-icon">📦</div>
                        <h3 className="hub-card-title">Inventario Principal</h3>
                        <p className="hub-card-text">{products.length} tipos de artículos</p>
                        <span className="hub-card-badge">Valor Total: ${totalValue.toLocaleString()}</span>
                    </div>
                </Link>

                <div className="product-card hub-card disabled">
                    <div className="hub-card-icon disabled">+</div>
                    <h3 className="hub-card-title disabled">Crear Nuevo Inventario</h3>
                    <p className="hub-card-text">(Próximamente)</p>
                </div>
            </div>
        </div>
    );
}