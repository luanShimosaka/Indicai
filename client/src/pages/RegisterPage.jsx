import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SuccessModal from '../components/SuccessModal';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        cpf: '',
        pixKey: '',
        address: '',
        password: '',
        termsAccepted: false
    });
    const [showModal, setShowModal] = useState(true);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    const handleSubmit = (e) => {
        e.preventDefault();
        // alert('Cadastro enviado para análise!');
        setShowModal(true);
        // Here we would handle the file uploads and form submission to the backend
    };
        // Here we would handle the file uploads and form submission to the backend
    };

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            
            {/* Decorative Background Elements */}
            <div style={{ 
                position: 'absolute', 
                top: '15%', 
                left: '-50px', 
                width: '200px', 
                height: '400px', 
                background: '#32CD32', 
                transform: 'rotate(-15deg)', 
                zIndex: 0 
            }}></div>
            <div style={{ 
                position: 'absolute', 
                top: '20%', 
                left: '-30px', 
                width: '200px', 
                height: '400px', 
                background: '#FF00FF', 
                transform: 'rotate(-15deg)', 
                zIndex: 0 
            }}></div>

            <div style={{ 
                position: 'absolute', 
                bottom: '-50px', 
                right: '-50px', 
                width: '300px', 
                height: '300px', 
                background: '#FF00FF', 
                transform: 'rotate(45deg)', 
                zIndex: 0 
            }}></div>
             <div style={{ 
                position: 'absolute', 
                bottom: '-80px', 
                right: '50px', 
                width: '300px', 
                height: '300px', 
                background: '#32CD32', 
                transform: 'rotate(45deg)', 
                zIndex: 0 
            }}></div>


            <div className="container" style={{ maxWidth: '600px', padding: '40px 20px', textAlign: 'center', flex: 1, position: 'relative', zIndex: 1 }}>
                
                {/* Header Text */}
                <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
                    <p style={{ fontSize: '1rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                        Olá, <strong>Yan!</strong> Falta pouco para você ativar sua conta de Indicador Oficial do <span style={{ color: '#DAA520', fontWeight: 'bold' }}>INDIC</span><span style={{ color: '#32CD32', fontWeight: 'bold' }}>AI</span>
                    </p>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem', color: '#555' }}>
                        Complete as informações abaixo para liberar o seu painel e começar a ganhar comissões pelas suas indicações.
                    </p>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem', color: '#555' }}>
                        Esta etapa é necessária para garantir a segurança da plataforma e liberar o seu QR Code e link de indicação.
                    </p>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem', color: '#555' }}>
                        Após o envio, seus dados serão analisados e sua conta será ativada em até <strong>1 dia útil.</strong>
                    </p>
                </div>

                {/* Form Card */}
                <div style={{ 
                    backgroundColor: '#fff', 
                    padding: '2rem', 
                    borderRadius: '10px', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    textAlign: 'left'
                }}>
                    <h2 style={{ 
                        fontSize: '2rem', 
                        fontWeight: '900', 
                        color: '#32CD32', 
                        textAlign: 'center', 
                        marginBottom: '2rem',
                        textTransform: 'uppercase'
                    }}>
                        CADASTRO
                    </h2>

                    <form onSubmit={handleSubmit}>
                        
                        {/* CPF */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>CPF</label>
                            <input 
                                type="text" 
                                name="cpf"
                                value={formData.cpf}
                                onChange={handleChange}
                                style={{ 
                                    width: '100%', 
                                    padding: '10px', 
                                    borderRadius: '5px', 
                                    border: 'none', 
                                    backgroundColor: '#E0E0E0' 
                                }} 
                                required
                            />
                        </div>

                        {/* RG/CNH Front */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>RG ou CNH (frente)</label>
                            <div style={{ 
                                backgroundColor: '#F0F0F0', 
                                padding: '10px', 
                                borderRadius: '5px', 
                                fontSize: '0.9rem', 
                                color: '#777',
                                cursor: 'pointer',
                                border: '1px dashed #ccc'
                            }}>
                                Upload de arquivo
                            </div>
                        </div>

                        {/* RG/CNH Back */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>RG ou CNH (verso)</label>
                            <div style={{ 
                                backgroundColor: '#F0F0F0', 
                                padding: '10px', 
                                borderRadius: '5px', 
                                fontSize: '0.9rem', 
                                color: '#777',
                                cursor: 'pointer',
                                border: '1px dashed #ccc'
                            }}>
                                Upload de arquivo
                            </div>
                        </div>

                        {/* Selfie */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>Selfie segurando o documento</label>
                            <div style={{ 
                                backgroundColor: '#F0F0F0', 
                                padding: '10px', 
                                borderRadius: '5px', 
                                fontSize: '0.9rem', 
                                color: '#777',
                                cursor: 'pointer',
                                border: '1px dashed #ccc'
                            }}>
                                Upload de imagem
                            </div>
                        </div>

                        {/* Pix Key */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>
                                Chave Pix para recebimento <br/>
                                <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>(e-mail, CPF ou telefone)</span>
                            </label>
                            <input 
                                type="text" 
                                name="pixKey"
                                value={formData.pixKey}
                                onChange={handleChange}
                                style={{ 
                                    width: '100%', 
                                    padding: '10px', 
                                    borderRadius: '5px', 
                                    border: 'none', 
                                    backgroundColor: '#E0E0E0' 
                                }} 
                                required
                            />
                        </div>

                        {/* Address */}
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>Endereço completo</label>
                            <input 
                                type="text" 
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                style={{ 
                                    width: '100%', 
                                    padding: '10px', 
                                    borderRadius: '5px', 
                                    border: 'none', 
                                    backgroundColor: '#E0E0E0' 
                                }} 
                                required
                            />
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#555' }}>Senha de acesso</label>
                            <input 
                                type="password" 
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                style={{ 
                                    width: '100%', 
                                    padding: '10px', 
                                    borderRadius: '5px', 
                                    border: 'none', 
                                    backgroundColor: '#E0E0E0' 
                                }} 
                                required
                            />
                        </div>

                        {/* Terms */}
                        <div style={{ marginBottom: '2rem', fontSize: '0.8rem', display: 'flex', alignItems: 'flex-start' }}>
                            <input 
                                type="checkbox" 
                                name="termsAccepted"
                                checked={formData.termsAccepted}
                                onChange={handleChange}
                                style={{ marginTop: '3px', marginRight: '10px' }}
                                required
                            />
                            <span>
                                Li e aceito os termos de participação do programa e-hunter Indicador.<br/>
                                <a href="#" style={{ color: '#32CD32', textDecoration: 'none', fontWeight: 'bold' }}>Leia os termos completos</a>
                            </span>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="btn" style={{ 
                            width: '100%',
                            backgroundColor: '#32CD32', 
                            color: 'white', 
                            padding: '15px', 
                            fontSize: '1rem', 
                            fontWeight: 'bold',
                            borderRadius: '50px',
                            boxShadow: '0 5px 15px rgba(50, 205, 50, 0.4)',
                            textTransform: 'uppercase',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                            ATIVAR MINHA CONTA DE INDICADOR
                        </button>

                        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.7rem', color: '#999' }}>
                            Seus dados estão protegidos com criptografia.<br/>
                            Após a verificação, você receberá seu link no seu principal e-mail.
                        </div>

                    </form>
                </div>

            </div>
            
            {/* Floating 3D Icon Placeholder (Simulated with CSS/Image if available) */}
            {/* In a real scenario, we would use the 3D image provided or a similar asset. 
                For now, I'll position a placeholder or just leave the layout clean as the user 
                didn't provide the 3D asset file specifically, but the reference shows it. 
                I will skip the 3D icon to keep it clean or use a simple placeholder if needed. */}
            
            {/* Success Modal */}
            <SuccessModal 
                isOpen={showModal} 
                userName="Yan Oliveira" 
                onClose={() => setShowModal(false)}
            />

        </div>
    );
};

export default RegisterPage;
