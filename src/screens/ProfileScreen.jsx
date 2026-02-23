import React, { useState, useContext } from 'react';
import { InventoryContext } from '../context/InventoryContext';
import '../styles/screens.css';

export default function ProfileScreen() {
    const { profile, setProfile } = useContext(InventoryContext);
    const [isEditing, setIsEditing] = useState(false);

    const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setProfile({ ...profile, photo: reader.result });
            reader.readAsDataURL(file);
        }
    };

    const toggleEdit = () => setIsEditing(!isEditing);

    return (
        <div className="centered-container narrow">
            <div className="detail-card">
                <h2 className="screen-title">Mi Perfil</h2>

                <div className="avatar-container">
                    <img src={profile.photo} alt={`Perfil de ${profile.name}`} className="profile-avatar" />
                    {isEditing && (
                        <input type="file" accept="image/*" onChange={handlePhotoChange} className="file-input" />
                    )}
                </div>

                <div className="inventory-form flat">
                    <div className="form-group">
                        <label>Nombre Completo</label>
                        {isEditing ? (
                            <input type="text" name="name" value={profile.name} onChange={handleChange} />
                        ) : (
                            <p className="readonly-field">{profile.name}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Correo Electrónico</label>
                        {isEditing ? (
                            <input type="email" name="email" value={profile.email} onChange={handleChange} />
                        ) : (
                            <p className="readonly-field">{profile.email}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Enlace de GitHub</label>
                        {isEditing ? (
                            <input type="text" name="github" value={profile.github} onChange={handleChange} />
                        ) : (
                            <p className="readonly-field">
                                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="profile-link">
                                    {profile.github}
                                </a>
                            </p>
                        )}
                    </div>

                    <button
                        onClick={toggleEdit}
                        className={`submit-btn mt-10 ${isEditing ? 'success-btn' : ''}`}
                    >
                        {isEditing ? '💾 Guardar Cambios' : '✏️ Editar Perfil'}
                    </button>
                </div>
            </div>
        </div>
    );
}