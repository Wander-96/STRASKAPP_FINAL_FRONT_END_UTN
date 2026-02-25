import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import '../styles/screens.css';

export default function LoginScreen() {
    const navigate = useNavigate();
    const [user, setUser] = useState('');

    const isDarkMode = localStorage.getItem('theme') === 'dark';
    const logoSrc = isDarkMode ? "/logo-straska-negro.png" : "/logo-straska-blanco.png";

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/inventory');
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <img
                    src={logoSrc}
                    alt="Straskapp Logo"
                    style={{ height: '70px', objectFit: 'contain', marginBottom: '10px' }}
                />
                <h2 className="login-title">Bienvenido a Straskapp</h2>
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