import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import '../styles/screens.css';

/* ==========================================================================
   SCREEN: LOGIN
   Handles user authentication and entry point routing.
   ========================================================================== */
export default function LoginScreen() {
    const navigate = useNavigate();
    const [user, setUser] = useState('');

    // Dynamic logo rendering based on the active UI theme
    const isDarkMode = localStorage.getItem('theme') === 'dark';
    const logoSrc = isDarkMode ? "/logo-straska-negro.png" : "/logo-straska-blanco.png";

    /* --- Form Submission Handler --- */
    const handleLogin = (e) => {
        e.preventDefault();
        // Redirects to the Inventories Hub (selection screen) upon successful login
        navigate('/inventories');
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