import React, { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

export default function ProductDetailScreen() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, deleteProduct } = useContext(InventoryContext);

    const product = products.find(p => String(p.id) === String(id));

    if (!product) {
        return (
            <div className="empty-state">
                <h2>Producto no encontrado</h2>
                <Link to="/inventory" className="submit-btn auto-width mt-10">Volver al inicio</Link>
            </div>
        );
    }

    const handleDelete = () => {
        const isConfirmed = window.confirm(`¿Estás seguro de que deseas eliminar "${product.name}" de forma permanente?`);
        if (isConfirmed) {
            deleteProduct(id);
            navigate('/inventory');
        }
    };

    const titleClass = product.quantity > 0 ? 'title-in-stock' : 'title-out-of-stock';

    return (
        <div className="centered-container">
            <Link to="/inventory" className="back-link block">← Volver al Inventario</Link>

            <div className="detail-card">
                <h2 className={`detail-title ${titleClass}`}>
                    {product.name}
                </h2>

                <div className="detail-layout">
                    <div className="detail-column">
                        <img
                            src={product.image || 'https://via.placeholder.com/400x300?text=Sin+Imagen'}
                            alt={product.name}
                            className="detail-image"
                        />
                    </div>

                    <div className="detail-column flex-col">
                        <div>
                            <p className="detail-text"><strong>Peso:</strong> {product.weight} kg</p>
                            <p className="detail-text"><strong>Cantidad en Stock:</strong> {product.quantity} unidades</p>
                            <p className="detail-price"><strong>Precio unitario:</strong> ${product.price}</p>
                            <p className="detail-description">
                                <strong>Descripción:</strong><br />
                                {product.description || 'No hay descripción disponible para este artículo.'}
                            </p>
                        </div>

                        <div className="detail-actions">
                            <Link to={`/edit/${product.id}`} className="submit-btn flex-1">
                                ✏️ Editar
                            </Link>
                            <button onClick={handleDelete} className="danger-btn">
                                🗑️ Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}