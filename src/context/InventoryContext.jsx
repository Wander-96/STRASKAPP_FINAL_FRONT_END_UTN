import React, { createContext, useState, useEffect } from 'react';
import { initialInventory } from '../data/initialInventory';

export const InventoryContext = createContext();

/* ==========================================================================
   CUSTOM HOOK: useLocalStorage
   Handles persistence of state in the browser's local storage.
   ========================================================================== */
function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading localStorage key: ${key}`, error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error(`Error saving to localStorage key: ${key}`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

/* ==========================================================================
   PROVIDER COMPONENT
   ========================================================================== */
export const InventoryProvider = ({ children }) => {
    // --- Global Persistent State ---
    const [inventories, setInventories] = useLocalStorage('straskapp_inventories', [
        {
            id: 'default-1',
            name: 'Inventario Principal',
            products: initialInventory
        }
    ]);

    const [activeInventoryId, setActiveInventoryId] = useLocalStorage('straskapp_active_inv', 'default-1');
    const [profile, setProfile] = useLocalStorage('straskapp_profile', {
        name: 'Santiago Lago',
        email: 'santiago.lago4@gmail.com',
        github: 'https://github.com/Wander-96',
        photo: 'https://github.com/Wander-96.png'
    });

    // --- Volatile State ---
    const [searchTerm, setSearchTerm] = useState('');

    // --- Derived Data (Active Inventory) ---
    const activeInventory = inventories.find(inv => inv.id === activeInventoryId) || inventories[0];
    const products = activeInventory ? activeInventory.products : [];

    // --- Inventory Management Actions ---
    const createInventory = (name) => {
        const newInventory = {
            id: Date.now().toString(),
            name: name,
            products: []
        };
        setInventories([...inventories, newInventory]);
    };

    const deleteInventory = (id) => {
        // Prevent deletion if it's the last remaining inventory
        if (inventories.length <= 1) {
            alert('No puedes eliminar tu único inventario. Crea uno nuevo antes de eliminar este.');
            return;
        }

        const updatedInventories = inventories.filter(inv => inv.id !== id);
        setInventories(updatedInventories);

        // If the deleted inventory was the active one, fallback to the first available
        if (activeInventoryId === id) {
            setActiveInventoryId(updatedInventories[0].id);
        }
    };

    const selectInventory = (id) => {
        setActiveInventoryId(id);
    };

    // --- Product Management Actions (Applies to Active Inventory) ---
    const addProduct = (newProduct) => {
        const updatedInventories = inventories.map(inv => {
            if (inv.id === activeInventoryId) {
                return { ...inv, products: [...inv.products, { ...newProduct, id: Date.now().toString() }] };
            }
            return inv;
        });
        setInventories(updatedInventories);
    };

    const updateProduct = (id, updatedProduct) => {
        const updatedInventories = inventories.map(inv => {
            if (inv.id === activeInventoryId) {
                return {
                    ...inv,
                    products: inv.products.map(p => String(p.id) === String(id) ? { ...updatedProduct, id: p.id } : p)
                };
            }
            return inv;
        });
        setInventories(updatedInventories);
    };

    const deleteProduct = (id) => {
        const updatedInventories = inventories.map(inv => {
            if (inv.id === activeInventoryId) {
                return {
                    ...inv,
                    products: inv.products.filter(p => String(p.id) !== String(id))
                };
            }
            return inv;
        });
        setInventories(updatedInventories);
    };

    // --- Derived Metrics ---
    const totalWeight = products.reduce((acc, p) => acc + (Number(p.weight) * Number(p.quantity)), 0);
    const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity)), 0);
    const totalQuantity = products.reduce((acc, p) => acc + Number(p.quantity), 0);

    return (
        <InventoryContext.Provider value={{
            inventories,
            activeInventoryId,
            createInventory,
            deleteInventory,
            selectInventory,
            products,
            addProduct,
            updateProduct,
            deleteProduct,
            totalWeight,
            totalValue,
            totalQuantity,
            searchTerm,
            setSearchTerm,
            profile,
            setProfile,
        }}>
            {children}
        </InventoryContext.Provider>
    );
};