import React from 'react';
import '../styles/screens.css';

// ==========================================
// ÍCONOS MINIMALISTAS (SVG - OUTLINE)
// ==========================================
const IconBigHeadphones = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--brand-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
    </svg>
);

const IconWhatsApp = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);

const IconEmail = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
);

export default function SupportScreen() {
    return (
        <div className="centered-container narrow">
            <div className="detail-card support-card">
                {/* Contenedor Flex para asegurar que el icono SVG se centre perfecto */}
                <div className="support-icon" style={{ display: 'flex', justifyContent: 'center' }}>
                    <IconBigHeadphones />
                </div>

                <h2 className="support-title">Centro de Soporte</h2>
                <p className="support-text">
                    ¿Tienes dudas sobre cómo usar la aplicación o encontraste algún error?
                    Estamos aquí para ayudarte. Contáctanos por tu canal preferido.
                </p>

                <div className="support-actions">
                    <a href="https://wa.me/5491100000000" target="_blank" rel="noopener noreferrer" className="whatsapp-btn support-btn">
                        <IconWhatsApp /> Escribir por WhatsApp
                    </a>

                    <a href="mailto:soporte@straskapp.com" className="submit-btn support-btn">
                        <IconEmail /> Enviar un Correo
                    </a>
                </div>
            </div>
        </div>
    );
}