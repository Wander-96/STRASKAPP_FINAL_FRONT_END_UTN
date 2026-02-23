import React from 'react';
import '../styles/screens.css';

export default function SupportScreen() {
    return (
        <div className="centered-container narrow">
            <div className="detail-card support-card">
                <div className="support-icon">🎧</div>
                <h2 className="support-title">Centro de Soporte</h2>
                <p className="support-text">
                    ¿Tienes dudas sobre cómo usar la aplicación o encontraste algún error?
                    Estamos aquí para ayudarte. Contáctanos por tu canal preferido.
                </p>

                <div className="support-actions">
                    <a href="https://wa.me/5491100000000" target="_blank" rel="noopener noreferrer" className="whatsapp-btn support-btn">
                        📱 Escribir por WhatsApp
                    </a>

                    <a href="mailto:soporte@straskapp.com" className="submit-btn support-btn">
                        ✉️ Enviar un Correo
                    </a>
                </div>
            </div>
        </div>
    );
}