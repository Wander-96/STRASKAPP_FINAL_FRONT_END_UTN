import React, { createContext, useState, useEffect } from 'react';
import { initialInventory } from '../data/initialInventory';

export const InventoryContext = createContext();

// ==========================================================================
// Custom Hook: LocalStorage Management
// ==========================================================================
function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key: ${key}`, error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn(`Error saving to localStorage key: ${key}`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

// ==========================================================================
// Provider Component
// ==========================================================================
export const InventoryProvider = ({ children }) => {
    // --- Persistent Global State ---
    const [products, setProducts] = useLocalStorage('inventario_pareja', initialInventory);
    const [profile, setProfile] = useLocalStorage('straskapp_profile', {
        name: 'Santiago Lago',
        email: 'santiago.lago4@gmail.com',
        github: 'https://github.com/Wander-96',
        photo: 'https://github.com/Wander-96.png'
    });

    // --- Volatile Global State ---
    const [searchTerm, setSearchTerm] = useState('');

    // --- Inventory Actions ---
    const addProduct = (newProduct) => {
        setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
    };

    const updateProduct = (id, updatedProduct) => {
        setProducts((prev) =>
            prev.map((p) => (String(p.id) === String(id) ? { ...updatedProduct, id: p.id } : p))
        );
    };

    const deleteProduct = (id) => {
        setProducts((prev) => prev.filter((p) => String(p.id) !== String(id)));
    };

    // --- Derived State Calculations ---
    const totalWeight = products.reduce((acc, p) => acc + (Number(p.weight) * Number(p.quantity)), 0);
    const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity)), 0);
    const totalQuantity = products.reduce((acc, p) => acc + Number(p.quantity), 0);

    return (
        <InventoryContext.Provider value={{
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