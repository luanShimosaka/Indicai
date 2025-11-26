import React, { useState } from 'react';

const Account = () => {
    const [formData, setFormData] = useState({
        name: 'Yan Oliveira',
        email: 'yan.oliveira@email.com',
        pixKey: '123.456.789-00',
        phone: '(11) 98765-4321'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Dados atualizados com sucesso!');
    };

    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '30px', color: '#333' }}>
                Minha Conta
            </h1>

            <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', maxWidth: '800px' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Nome Completo</label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>E-mail</label>
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Chave Pix</label>
                            <input 
                                type="text" 
                                name="pixKey"
                                value={formData.pixKey}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Telefone / WhatsApp</label>
                            <input 
                                type="text" 
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                            />
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px', color: '#333', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                        Alterar Senha
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Nova Senha</label>
                            <input 
                                type="password" 
                                placeholder="********"
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Confirmar Senha</label>
                            <input 
                                type="password" 
                                placeholder="********"
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                            />
                        </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <button 
                            type="submit" 
                            style={{ 
                                backgroundColor: '#32CD32', 
                                color: 'white', 
                                padding: '12px 30px', 
                                borderRadius: '30px', 
                                border: 'none', 
                                fontSize: '1rem', 
                                fontWeight: 'bold', 
                                cursor: 'pointer',
                                boxShadow: '0 5px 15px rgba(50, 205, 50, 0.3)'
                            }}
                        >
                            Salvar Alterações
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Account;
