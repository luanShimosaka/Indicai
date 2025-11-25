import React, { useEffect } from 'react';

const CompaniesPage = () => {
    useEffect(() => {
        // Add b2b-mode class to body when mounting
        document.body.classList.add('b2b-mode');
        
        // Remove b2b-mode class when unmounting
        return () => {
            document.body.classList.remove('b2b-mode');
        };
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1>ESCALE SUAS VENDAS COM <span style={{color: 'var(--accent-navy)'}}>INDICAÇÕES QUALIFICADAS</span></h1>
                        <p>Conectamos sua empresa a uma rede de indicadores motivados. Receba leads quentes, reduza seu Custo de Aquisição (CAC) e pague apenas pelo resultado.</p>
                        <br />
                        <a href="#cadastro-empresa" className="btn btn-cta">CADASTRAR MINHA EMPRESA</a>
                    </div>
                    <div className="hero-image">
                        <img src="https://placehold.co/500x500/png?text=Business+Meeting" alt="Reunião de negócios" />
                        <div className="hero-badge badge-1" style={{color: 'var(--accent-navy)'}}>
                            <i className="fas fa-chart-line"></i> +30% em Vendas
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">POR QUE USAR O <br /> <span style={{color: 'var(--accent-navy)'}}><span style={{color: '#DAA520'}}>INDIC</span><span style={{color: 'var(--primary-green)'}}>AI</span> EMPRESAS?</span></h2>
                    <div className="steps-grid">
                        <div className="step-card" style={{backgroundColor: 'white', color: 'var(--text-dark)', border: '1px solid #eee', boxShadow: '0 10px 30px rgba(0,0,0,0.05)'}}>
                            <div className="step-icon"><i className="fas fa-funnel-dollar"></i></div>
                            <h3>Reduza seu CAC</h3>
                            <p>Elimine gastos com anúncios ineficientes. Invista em quem realmente traz clientes para você.</p>
                        </div>
                        <div className="step-card" style={{backgroundColor: 'white', color: 'var(--text-dark)', border: '1px solid #eee', boxShadow: '0 10px 30px rgba(0,0,0,0.05)'}}>
                            <div className="step-icon"><i className="fas fa-users"></i></div>
                            <h3>Leads Qualificados</h3>
                            <p>Indicações vêm de pessoas reais que conhecem seu serviço, garantindo maior taxa de conversão.</p>
                        </div>
                        <div className="step-card" style={{backgroundColor: 'white', color: 'var(--text-dark)', border: '1px solid #eee', boxShadow: '0 10px 30px rgba(0,0,0,0.05)'}}>
                            <div className="step-icon"><i className="fas fa-laptop-medical"></i></div>
                            <h3>Gestão Completa</h3>
                            <p>Painel intuitivo para acompanhar leads, status das vendas e pagamentos de comissões.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ideal For Section */}
            <section className="audience">
                <div className="container">
                    <div className="audience-content">
                        <div className="audience-image">
                            <img src="https://placehold.co/600x400/png?text=Modern+Office" alt="Escritório moderno" />
                        </div>
                        <div className="audience-list">
                            <h2 className="section-title" style={{textAlign: 'left'}}>IDEAL PARA <br /> SUA EMPRESA</h2>
                            <ul>
                                <li>Corretoras de Seguros e Planos de Saúde</li>
                                <li>Clínicas Odontológicas e Médicas</li>
                                <li>Concessionárias de Veículos</li>
                                <li>Imobiliárias e Construtoras</li>
                                <li>Prestadores de Serviços B2C</li>
                            </ul>
                            <a href="#cadastro-empresa" className="btn btn-primary" style={{backgroundColor: 'var(--accent-navy)', marginTop: '1rem'}}>QUERO PARCEIROS INDICANDO</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default CompaniesPage;
