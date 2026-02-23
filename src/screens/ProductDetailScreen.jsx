import React, { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

// ==========================================
// ÍCONOS MINIMALISTAS (SVG - OUTLINE)
// ==========================================
const IconEdit = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
);

const IconTrash = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        <line x1="10" y1="11" x2="10" y2="17"></line>
        <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
);

export default function ProductDetailScreen() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, deleteProduct } = useContext(InventoryContext);

    const product = products.find(p => String(p.id) === String(id));

    if (!product) {
        return (
            <div className="empty-state">
                <h2>Producto no encontrado</h2>
                <Link to="/inventory" className="submit-btn auto-width mt-10" style={{ textDecoration: 'none' }}>Volver al inicio</Link>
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
            <Link to="/inventory" className="back-link block" style={{ textDecoration: 'none' }}>← Volver al Inventario</Link>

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
                            <Link
                                to={`/edit/${product.id}`}
                                className="submit-btn flex-1"
                                /* Lógica Senior: text-decoration none quita la raya, y flex alinea el icono */
                                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <IconEdit /> Editar
                            </Link>
                            <button
                                onClick={handleDelete}
                                className="danger-btn"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <IconTrash /> Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}