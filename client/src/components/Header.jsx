import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();
    const isCompaniesPage = location.pathname === '/companies';
    const isActivationPage = location.pathname === '/ativar-conta';
    const isRegisterPage = location.pathname === '/cadastro-completo';

    return (
        <header>
            <div className="container">
                <div className="logo">
                    INDIC<span>AI</span> 
                    {isCompaniesPage && (
                        <span style={{fontSize: '0.8rem', color: 'var(--accent-navy)', textTransform: 'uppercase', letterSpacing: '2px', marginLeft: '10px'}}>
                            Empresas
                        </span>
                    )}
                    {!isCompaniesPage && (
                        <span style={{fontSize: '0.8rem', color: 'var(--primary-green)', textTransform: 'uppercase', letterSpacing: '2px', marginLeft: '10px'}}>
                            Indicadores
                        </span>
                    )}
                </div>
                <nav>
                    {!isActivationPage && !isRegisterPage && (
                        isCompaniesPage ? (
                            <Link to="/" className="btn" style={{color: 'var(--accent-navy)', border: '1px solid var(--accent-navy)'}}>
                                Sou Indicador
                            </Link>
                        ) : (
                            <Link to="/companies" className="btn" style={{color: 'var(--dark-green)', border: '1px solid var(--dark-green)'}}>
                                Para Empresas
                            </Link>
                        )
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
