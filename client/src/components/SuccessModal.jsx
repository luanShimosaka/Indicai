import React from 'react';

const SuccessModal = ({ isOpen, userName, onClose }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: '#ffffff',
                width: '90%',
                maxWidth: '800px',
                display: 'flex',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
                position: 'relative',
                minHeight: '400px'
            }}>
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'none',
                        border: 'none',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        color: '#ffffffff',
                        zIndex: 10
                    }}
                >
                    ✕
                </button>

                {/* Left Content */}
                <div style={{ padding: '50px 100px 50px 40px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem', color: '#000', lineHeight: '1.2' }}>
                        Cadastro enviado com sucesso!
                    </h2>
                    <p style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#000' }}>
                        Obrigado, {userName || 'Parceiro'}.
                    </p>
                    <p style={{ marginBottom: '1rem', color: '#555', lineHeight: '1.6', fontSize: '1rem' }}>
                        Recebemos seus dados e sua solicitação está em análise.
                    </p>
                    <p style={{ marginBottom: '1rem', color: '#555', lineHeight: '1.6', fontSize: '1rem' }}>
                        Em breve você receberá um e-mail com as instruções para ativar sua conta no painel do indicador.
                    </p>
                    <p style={{ marginTop: '1.5rem', fontStyle: 'italic', color: '#000', fontWeight: '600', fontSize: '1rem' }}>
                        Enquanto isso, fique atento à sua caixa de entrada <br/>(e também ao Spam/Lixo eletrônico).
                    </p>
                </div>

                {/* Right Sidebar (Green) */}
                <div style={{
                    width: '150px',
                    backgroundColor: '#32CD32',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative'
                }}>
                    {/* Checkmark Icon Circle - Overlapping the border */}
                     <div style={{
                        width: '140px',
                        height: '140px',
                        backgroundColor: '#E8F5E9', // Very light green/white
                        borderRadius: '50%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                        position: 'absolute',
                        left: '-70px', // Halfway overlapping
                        border: '8px solid #32CD32' // Green border to match sidebar
                    }}>
                        {/* Checkmark SVG */}
                        <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#32CD32" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuccessModal;
