import React from 'react';

const LandingPage = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1>GANHE UMA <span style={{color: 'var(--primary-green)'}}>RENDA EXTRA INDICANDO</span> SERVIÇOS COM O <span style={{color: '#DAA520'}}>INDIC</span><span style={{color: 'var(--primary-green)'}}>AI</span></h1>
                        <p>Indique pessoas para serviços como plano de saúde, seguro de vida, e mais. Quando elas fecharem, você recebe uma comissão direto no Pix. Acompanhe tudo por um painel exclusivo e gratuito.</p>
                        <br />
                        <a href="#cadastro" className="btn btn-cta">QUERO SER UM INDICADOR</a>
                    </div>
                    <div className="hero-image">
                        <img src="https://placehold.co/500x500/png?text=Smiling+Professional" alt="Pessoa sorrindo usando celular" />
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">COMO FUNCIONA O <br /> <span style={{color: 'var(--dark-green)'}}>INDICADORES</span></h2>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-icon"><i className="fas fa-user-plus"></i></div>
                            <h3>Cadastre-se gratuitamente</h3>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><i className="fas fa-qrcode"></i></div>
                            <h3>Compartilhe seu Link e QR Code</h3>
                        </div>
                        <div className="step-card">
                            <div className="step-icon"><i className="fas fa-hand-holding-usd"></i></div>
                            <h3>Ganhe comissões em cada venda fechada</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* Target Audience */}
            <section className="audience">
                <div className="container">
                    <div className="audience-content">
                        <div className="audience-list">
                            <h2 className="section-title" style={{textAlign: 'left'}}>QUEM PODE SE TORNAR <br /> UM INDICADOR?</h2>
                            <ul>
                                <li>Motoristas de app</li>
                                <li>Recepcionistas</li>
                                <li>Donos de salão</li>
                                <li>Profissionais da área da saúde</li>
                                <li>Qualquer pessoa que tenha contato com o público!</li>
                            </ul>
                            <p style={{fontWeight: 'bold', marginTop: '1rem'}}>SE VOCÊ CONVERSA COM PESSOAS, VOCÊ PODE INDICAR. E GANHAR POR ISSO.</p>
                        </div>
                        <div className="audience-image">
                            <img src="https://placehold.co/600x400/png?text=Driver+in+Car" alt="Motorista de aplicativo" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="services">
                <div className="container">
                    <h2 className="section-title">QUAIS SERVIÇOS VOCÊ PODE INDICAR?</h2>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="step-icon"><i className="fas fa-heartbeat"></i></div>
                            <h3>PLANO DE SAÚDE</h3>
                        </div>
                        <div className="service-card">
                            <div className="step-icon"><i className="fas fa-tooth"></i></div>
                            <h3>PLANO ODONTOLÓGICO</h3>
                        </div>
                        <div className="service-card">
                            <div className="step-icon"><i className="fas fa-shield-alt"></i></div>
                            <h3>SEGURO VIDA</h3>
                        </div>
                        <div className="service-card">
                            <div className="step-icon"><i className="fas fa-car"></i></div>
                            <h3>SEGURO AUTO</h3>
                        </div>
                    </div>
                </div>
                <div style={{backgroundColor: 'var(--dark-green)', color: 'white', padding: '1rem', textAlign: 'center', marginTop: '2rem'}}>
                    <h3 style={{margin: 0}}>ENTRE OUTROS</h3>
                </div>
            </section>
        </>
    );
};

export default LandingPage;
