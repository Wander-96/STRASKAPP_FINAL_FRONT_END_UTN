import React from 'react';
import { Link } from 'react-router';
// Importamos la hoja de estilos dedicada (Opción B)
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
    const subtotal = Number(product.price) * Number(product.quantity);

    // Lógica para determinar la clase del título según el stock
    const titleClass = product.quantity > 0 ? 'in-stock' : 'out-of-stock';

    return (
        <Link to={`/product/${product.id}`} className="product-card-link">
            <div className="product-card">
                <div className="card-image-container">
                    <img
                        src={product.image || 'https://via.placeholder.com/300x200?text=Sin+Imagen'}
                        alt={product.name}
                        className="card-image"
                    />
                </div>

                <div className="card-content">
                    {/* APLICAMOS LA CLASE CONDICIONAL AQUÍ */}
                    <h3 className={`card-title ${titleClass}`}>
                        {product.name}
                    </h3>

                    <div className="card-details">
                        <p><strong>Peso:</strong> {product.weight} kg</p>
                        <p><strong>Cantidad:</strong> {product.quantity} u.</p>
                        <p><strong>Precio unitario:</strong> ${product.price}</p>
                    </div>

                    <div className="card-footer">
                        <div>
                            {/* Clases limpias en lugar de style={{...}} */}
                            <span className="subtotal-label">Subtotal:</span>
                            <br />
                            <span className="product-price subtotal-value">
                                ${subtotal}
                            </span>
                        </div>
                        <span className="view-more">Ver +</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}