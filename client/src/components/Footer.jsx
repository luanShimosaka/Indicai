import React from 'react';
import { useLocation } from 'react-router-dom';

const Footer = () => {
    const location = useLocation();
    const isCompaniesPage = location.pathname === '/companies';

    if (location.pathname === '/ativar-conta' || location.pathname === '/cadastro-completo') {
        return null;
    }

    return (
        <section className="footer-cta" id={isCompaniesPage ? "cadastro-empresa" : "cadastro"}>
            <div className="container footer-content">
                <div className="cta-text">
                    {isCompaniesPage ? (
                        <>
                            <h2>TRANSFORME SUA REDE DE CONTATOS EM MÁQUINA DE VENDAS</h2>
                            <p>Preencha o formulário para falar com um de nossos consultores e entender como implantar o <span style={{color: '#DAA520', fontWeight: 'bold'}}>INDIC</span><span style={{color: 'var(--primary-green)', fontWeight: 'bold'}}>AI</span> no seu negócio.</p>
                        </>
                    ) : (
                        <>
                            <h2>CADASTRE-SE AGORA PARA COMEÇAR A INDICAR E GANHAR COMISSÕES</h2>
                            <p>Preencha os dados abaixo para receber o link com o vídeo explicativo e liberar seu acesso ao painel exclusivo dos indicadores.</p>
                        </>
                    )}
                </div>
                <div className="cta-form">
                    <h3>{isCompaniesPage ? "CADASTRO EMPRESARIAL" : "CADASTRO"}</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        alert('Obrigado pelo interesse! Em breve entraremos em contato.');
                        e.target.reset();
                    }}>
                        {isCompaniesPage ? (
                            <>
                                <div className="form-group">
                                    <i className="fas fa-building"></i>
                                    <input type="text" placeholder="Nome da Empresa" required />
                                </div>
                                <div className="form-group">
                                    <i className="fas fa-user-tie"></i>
                                    <input type="text" placeholder="Nome do Responsável" required />
                                </div>
                                <div className="form-group">
                                    <i className="fas fa-phone"></i>
                                    <input type="tel" placeholder="Telefone / WhatsApp" required />
                                </div>
                                <div className="form-group">
                                    <i className="fas fa-envelope"></i>
                                    <input type="email" placeholder="E-mail Corporativo" required />
                                </div>
                                <button type="submit" className="btn-submit">SOLICITAR CONTATO</button>
                            </>
                        ) : (
                            <>
                                <div className="form-group">
                                    <i className="fas fa-user"></i>
                                    <input type="text" placeholder="Nome completo" required />
                                </div>
                                <div className="form-group">
                                    <i className="fas fa-phone"></i>
                                    <input type="tel" placeholder="Número de telefone" required />
                                </div>
                                <div className="form-group">
                                    <i className="fas fa-envelope"></i>
                                    <input type="email" placeholder="E-mail" required />
                                </div>
                                <button type="submit" className="btn-submit">ATIVAR MINHA CONTA DE INDICADOR</button>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Footer;
