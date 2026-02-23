import React, { createContext, useState, useEffect } from 'react';
import { initialInventory } from '../data/initialInventory';

export const InventoryContext = createContext();

// ==========================================
// CUSTOM HOOK: Aplicando DRY al máximo
// ==========================================
// Esta función encapsula toda la lógica de leer y guardar en localStorage.
// ¡Ahora puedes usarla para cualquier cosa que quieras guardar en el navegador!
function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error leyendo localStorage: ${key}`, error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn(`Error guardando en localStorage: ${key}`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

export const InventoryProvider = ({ children }) => {
    // 1. Estados Globales Persistentes (DRY: 2 líneas en vez de 12)
    const [products, setProducts] = useLocalStorage('inventario_pareja', initialInventory);
    const [profile, setProfile] = useLocalStorage('straskapp_profile', {
        name: 'Santiago Lago',
        email: 'santiago.lago4@gmail.com',
        github: 'https://github.com/Wander-96',
        photo: 'https://github.com/Wander-96.png'
    });

    // 2. Estado Global Volátil (No necesita guardarse al recargar)
    const [searchTerm, setSearchTerm] = useState('');

    // 3. Funciones del Inventario (KISS: Inmutabilidad pura)
    const addProduct = (newProduct) => setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);

    const updateProduct = (id, updatedProduct) => {
        setProducts((prev) => prev.map((p) => (String(p.id) === String(id) ? { ...updatedProduct, id: p.id } : p)));
    };

    const deleteProduct = (id) => setProducts((prev) => prev.filter((p) => String(p.id) !== String(id)));

    // 4. Cálculos Derivados
    const totalWeight = products.reduce((acc, p) => acc + (Number(p.weight) * Number(p.quantity)), 0);
    const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity)), 0);
    const totalQuantity = products.reduce((acc, p) => acc + Number(p.quantity), 0);

    return (
        <InventoryContext.Provider value={{
            products, addProduct, updateProduct, deleteProduct,
            totalWeight, totalValue, totalQuantity,
            searchTerm, setSearchTerm,
            profile, setProfile,
        }}>
            {children}
        </InventoryContext.Provider>
    );
};