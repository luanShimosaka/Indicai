import React from 'react';

const MyLink = () => {
    const referralLink = "https://indicai.com.br/ref/yanoliveira";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralLink);
        alert('Link copiado!');
    };

    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '30px', color: '#333' }}>
                Meu Link de Indicação
            </h1>

            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                
                {/* QR Code Card */}
                <div style={{ 
                    backgroundColor: 'white', 
                    padding: '40px', 
                    borderRadius: '20px', 
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    flex: 1,
                    minWidth: '300px'
                }}>
                    <div style={{ 
                        width: '250px', 
                        height: '250px', 
                        backgroundColor: '#f0f0f0', 
                        marginBottom: '30px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: '10px',
                        border: '2px dashed #ccc'
                    }}>
                        <span style={{ color: '#999', fontWeight: 'bold' }}>QR CODE AQUI</span>
                    </div>
                    <p style={{ textAlign: 'center', color: '#666', lineHeight: '1.6' }}>
                        Mostre este QR Code para seus clientes ou amigos.<br/>
                        Ao escanear, eles serão direcionados para sua página de indicação.
                    </p>
                </div>

                {/* Link Card */}
                <div style={{ 
                    backgroundColor: 'white', 
                    padding: '40px', 
                    borderRadius: '20px', 
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    flex: 1,
                    minWidth: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <h3 style={{ marginBottom: '20px', color: '#333' }}>Compartilhe seu link</h3>
                    <p style={{ marginBottom: '30px', color: '#666' }}>
                        Envie este link pelo WhatsApp, redes sociais ou e-mail.
                    </p>

                    <div style={{ 
                        display: 'flex', 
                        backgroundColor: '#f9f9f9', 
                        padding: '15px', 
                        borderRadius: '10px', 
                        border: '1px solid #eee',
                        marginBottom: '20px',
                        alignItems: 'center'
                    }}>
                        <span style={{ 
                            flex: 1, 
                            color: '#555', 
                            fontFamily: 'monospace', 
                            fontSize: '1.1rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                        }}>
                            {referralLink}
                        </span>
                    </div>

                    <button 
                        onClick={copyToClipboard}
                        style={{
                            backgroundColor: '#32CD32',
                            color: 'white',
                            border: 'none',
                            padding: '15px',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '10px',
                            transition: 'background 0.2s'
                        }}
                    >
                        <span>📋</span> Copiar Link
                    </button>

                    <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
                        <button style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #25D366', color: '#25D366', background: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                            WhatsApp
                        </button>
                        <button style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #1877F2', color: '#1877F2', background: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                            Facebook
                        </button>
                        <button style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #E1306C', color: '#E1306C', background: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                            Instagram
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MyLink;
