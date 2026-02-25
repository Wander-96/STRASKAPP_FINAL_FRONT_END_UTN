import React, { useContext } from 'react';
import { useNavigate } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

/* ==========================================================================
   SCREEN: INVENTORIES HUB
   Displays all user inventories and allows the creation of new ones.
   ========================================================================== */
export default function InventoriesScreen() {
    const { inventories, selectInventory, createInventory } = useContext(InventoryContext);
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
                            style={{ cursor: 'pointer' }}
                        >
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