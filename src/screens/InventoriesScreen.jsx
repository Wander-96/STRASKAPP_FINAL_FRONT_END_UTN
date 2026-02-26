import React, { useContext } from 'react';
import { useNavigate } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

/* ==========================================================================
   SCREEN: INVENTORIES HUB
   Displays all user inventories, allows creation and deletion.
   ========================================================================== */
export default function InventoriesScreen() {
    const { inventories, selectInventory, createInventory, deleteInventory } = useContext(InventoryContext);
    const navigate = useNavigate();

    const handleSelectInventory = (id) => {
        selectInventory(id);
        navigate('/inventory');
    };

    const handleCreateInventory = () => {
        const inventoryName = window.prompt('Ingrese el nombre del nuevo inventario:');
        if (inventoryName && inventoryName.trim() !== '') {
            createInventory(inventoryName.trim());
        }
    };

    const handleDeleteInventory = (e, id, name) => {
        e.stopPropagation(); // Prevents the card click event from firing
        const confirmDelete = window.confirm(`¿Estás seguro de que deseas eliminar el inventario "${name}" y todos sus artículos de forma permanente?`);
        if (confirmDelete) {
            deleteInventory(id);
        }
    };

    return (
        <div className="centered-container">
            <h2 className="screen-title">Mis Inventarios</h2>

            <div className="inventories-grid">
                {/* --- Mapped Inventories --- */}
                {inventories.map((inv) => {
                    const invValue = inv.products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity)), 0);

                    return (
                        <div
                            key={inv.id}
                            className="product-card hub-card"
                            onClick={() => handleSelectInventory(inv.id)}
                            style={{ cursor: 'pointer', position: 'relative' }}
                        >
                            {/* Delete Button */}
                            <button
                                onClick={(e) => handleDeleteInventory(e, inv.id, inv.name)}
                                style={{
                                    position: 'absolute',
                                    top: '15px',
                                    right: '15px',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-muted, #64748b)',
                                    fontSize: '1.2rem',
                                    cursor: 'pointer',
                                    transition: 'color 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#dc3545'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted, #64748b)'}
                                title="Eliminar inventario"
                            >
                                ✕
                            </button>

                            <div className="hub-card-icon">📦</div>
                            <h3 className="hub-card-title">{inv.name}</h3>
                            <p className="hub-card-text">{inv.products.length} tipos de artículos</p>
                            <span className="hub-card-badge">Valor Total: ${invValue.toLocaleString()}</span>
                        </div>
                    );
                })}

                {/* --- Create New Inventory Action --- */}
                <div
                    className="product-card hub-card new-inventory"
                    onClick={handleCreateInventory}
                    style={{ cursor: 'pointer', border: '2px dashed var(--border-color)', backgroundColor: 'transparent', boxShadow: 'none' }}
                >
                    <div className="hub-card-icon" style={{ color: 'var(--text-dark)' }}>+</div>
                    <h3 className="hub-card-title" style={{ color: 'var(--text-dark)' }}>Crear Nuevo Inventario</h3>
                </div>
            </div>
        </div>
    );
}