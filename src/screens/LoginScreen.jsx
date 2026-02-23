import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import '../styles/screens.css';

export default function LoginScreen() {
    const navigate = useNavigate();
    const [user, setUser] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/inventory');
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">Bienvenido al Inventario</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        placeholder="Usuario"
                        className="login-input"
                        onChange={(e) => setUser(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        className="login-input"
                        required
                    />
                    <button type="submit" className="login-btn">Entrar</button>
                </form>
            </div>
        </div>
    );
}