import React from 'react';
import { Link } from 'react-router-dom';

const ActivationPage = () => {
    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Top Green Bar */}
            <div style={{ height: '20px', backgroundColor: '#32CD32', width: '100%' }}></div>

            <div className="container" style={{ maxWidth: '800px', padding: '40px 20px', textAlign: 'center', flex: 1 }}>
                
                {/* Header Section */}
                <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#000', lineHeight: '1.2', marginBottom: '1rem', textTransform: 'uppercase' }}>
                    VOCÊ ESTÁ A UM PASSO DE COMEÇAR A <br />
                    GANHAR COMISSÕES COM O <span style={{ color: '#DAA520' }}>INDIC</span><span style={{ color: '#32CD32' }}>AI</span>
                </h1>

                <div style={{ marginBottom: '2rem' }}>
                    <p style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Assista este vídeo antes de continuar</p>
                    <p style={{ color: '#666' }}>Em menos de 2 minutos você vai entender como funciona o programa e como começar a ganhar ainda hoje.</p>
                </div>

                {/* Video Placeholder */}
                <div style={{ 
                    backgroundColor: '#000', 
                    width: '100%', 
                    aspectRatio: '16/9', 
                    marginBottom: '3rem',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                }}>
                    <div style={{ 
                        width: '80px', 
                        height: '80px', 
                        borderRadius: '50%', 
                        border: '4px solid rgba(255,255,255,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div style={{
                            width: 0, 
                            height: 0, 
                            borderTop: '15px solid transparent',
                            borderBottom: '15px solid transparent',
                            borderLeft: '25px solid rgba(255,255,255,0.8)',
                            marginLeft: '5px'
                        }}></div>
                    </div>
                </div>

                {/* Content Card */}
                <div style={{ 
                    backgroundColor: '#f9f9f9', 
                    padding: '3rem', 
                    borderRadius: '20px', 
                    textAlign: 'left',
                    marginBottom: '3rem'
                }}>
                    <p style={{ marginBottom: '1.5rem', fontWeight: '500' }}>
                        O programa de Indicadores do IndicAi foi criado para você que quer ganhar uma renda extra de forma simples, sem precisar vender.
                    </p>
                    <p style={{ marginBottom: '1.5rem', fontWeight: 'bold' }}>
                        Você indica. A gente vende. Você recebe.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Com seu link e QR Code exclusivos, você poderá indicar pessoas para serviços como plano de saúde, seguro de vida, estética e muito mais.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Quando alguém fecha um serviço através da sua indicação, você recebe comissão direto no Pix.
                    </p>
                    
                    <p style={{ marginBottom: '1rem', fontWeight: 'bold' }}>No seu painel, você vai acompanhar:</p>
                    <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem' }}>
                        <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: '#32CD32', marginRight: '10px', fontSize: '1.2rem' }}>•</span> Quantas pessoas clicaram no seu link
                        </li>
                        <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: '#32CD32', marginRight: '10px', fontSize: '1.2rem' }}>•</span> Quais serviços elas visualizaram
                        </li>
                        <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: '#32CD32', marginRight: '10px', fontSize: '1.2rem' }}>•</span> E quanto você já ganhou em comissões
                        </li>
                        <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <span style={{ color: '#32CD32', marginRight: '10px', fontSize: '1.2rem' }}>•</span> Tenha controle total das suas comissões — pagas e pendentes
                        </li>
                    </ul>

                    <p style={{ fontWeight: '500' }}>
                        É simples, transparente e 100% gratuito.<br/>
                        Você pode indicar por WhatsApp, redes sociais, no seu trabalho ou até com QR Code impresso.
                    </p>
                </div>

                {/* Bottom CTA */}
                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '1rem', textTransform: 'uppercase' }}>
                        PRONTO PARA ATIVAR SUA CONTA E COMEÇAR A INDICAR?
                    </h2>
                    <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
                        Clique no botão abaixo para fazer seu cadastro completo e liberar seu painel de Indicador.
                    </p>
                    
                    <Link to="/cadastro-completo" className="btn" style={{ 
                        backgroundColor: '#32CD32', 
                        color: 'white', 
                        padding: '20px 40px', 
                        fontSize: '1.2rem', 
                        borderRadius: '50px',
                        boxShadow: '0 10px 25px rgba(50, 205, 50, 0.4)',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        display: 'inline-block',
                        textDecoration: 'none'
                    }}>
                        FAZER MEU CADASTRO COMPLETO AGORA
                    </Link>
                </div>

                <div style={{ fontSize: '0.8rem', color: '#999', paddingBottom: '20px' }}>
                    SEU SUCESSO NÃO DEPENDE DE SORTE, DEPENDE DE AÇÃO.<br/>
                    NÃO PERCA TEMPO E COMECE A INDICAR AGORA MESMO.
                </div>

            </div>
        </div>
    );
};

export default ActivationPage;
