import React, { useState, useContext } from 'react';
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

// Agregamos también un icono minimalista para "Guardar"
const IconSave = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
        <polyline points="17 21 17 13 7 13 7 21"></polyline>
        <polyline points="7 3 7 8 15 8"></polyline>
    </svg>
);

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
                        /* Lógica Senior: Usamos Flexbox para alinear perfectamente el icono y el texto */
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        {isEditing ? (
                            <>
                                <IconSave /> Guardar Cambios
                            </>
                        ) : (
                            <>
                                <IconEdit /> Editar Perfil
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}