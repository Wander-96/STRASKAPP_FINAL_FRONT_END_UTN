import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

export default function EditProductScreen() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, updateProduct } = useContext(InventoryContext);

    const [formData, setFormData] = useState({
        name: '',
        weight: '',
        price: '',
        quantity: '',
        description: '',
        image: ''
    });

    useEffect(() => {
        const productToEdit = products.find(p => String(p.id) === String(id));
        if (productToEdit) setFormData(productToEdit);
    }, [id, products]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => setFormData({ ...formData, image: reader.result });
        if (file) reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (Number(formData.price) < 0 || Number(formData.weight) < 0 || Number(formData.quantity) < 0) {
            alert("Error: Los valores numéricos no pueden ser negativos.");
            return;
        }
        updateProduct(id, formData);
        navigate(`/product/${id}`);
    };

    return (
        <div className="screen-container">
            <div className="back-link-container">
                <Link to={`/product/${id}`} className="back-link">← Cancelar y Volver al Detalle</Link>
            </div>

            <div className="inventory-form">
                <h2 className="screen-title">Editar Artículo</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Nombre del Producto</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Peso (kg)</label>
                        <input type="number" name="weight" min="0" step="0.01" value={formData.weight} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Cantidad en stock</label>
                        <input type="number" name="quantity" min="0" step="1" value={formData.quantity} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Precio unitario ($)</label>
                        <input type="number" name="price" min="0" step="0.01" value={formData.price} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Cambiar Foto</label>
                        <input type="file" accept="image/*" onChange={handleImageChange} className="file-input" />
                    </div>

                    {formData.image && (
                        <div className="image-preview-container">
                            <img src={formData.image} alt="Preview" className="image-preview" />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Descripción detallada</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="4"></textarea>
                    </div>

                    <button type="submit" className="submit-btn mt-10">Guardar Cambios</button>
                </form>
            </div>
        </div>
    );
}