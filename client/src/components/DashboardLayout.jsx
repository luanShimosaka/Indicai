import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import LogOffModal from './LogOffModal';

const DashboardLayout = () => {
    const location = useLocation();
    const [isLogOffModalOpen, setIsLogOffModalOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    const menuItems = [
        { path: '/painel', label: 'Home', icon: '🏠' },
        { path: '/painel/meu-link', label: 'Meu Link', icon: '🔗' },
        { path: '/painel/indicacoes', label: 'Indicações', icon: '👥' },
        { path: '/painel/pagamentos', label: 'Pagamentos', icon: '💰' },
        { path: '/painel/conta', label: 'Minha Conta', icon: '⚙️' },
    ];

    const handleLogOff = () => {
        // Logic to clear session/token would go here
        console.log('Logging off...');
        window.location.href = '/login'; // Redirect to login for now
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f4f4' }}>
            
            {/* Sidebar */}
            <aside style={{
                width: '250px',
                backgroundColor: '#fff',
                boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 100
            }}>
                {/* Logo Area */}
                <div style={{ padding: '30px 20px', borderBottom: '1px solid #eee' }}>
                    <div style={{ fontSize: '24px', fontWeight: '900', color: '#DAA520', letterSpacing: '-1px' }}>
                        INDIC<span style={{ color: '#32CD32' }}>AI</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, padding: '20px 0' }}>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {menuItems.map((item) => (
                            <li key={item.path} style={{ marginBottom: '5px' }}>
                                <Link 
                                    to={item.path}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '12px 25px',
                                        textDecoration: 'none',
                                        color: isActive(item.path) ? '#32CD32' : '#555',
                                        backgroundColor: isActive(item.path) ? '#f0fdf0' : 'transparent',
                                        borderLeft: isActive(item.path) ? '4px solid #32CD32' : '4px solid transparent',
                                        fontWeight: isActive(item.path) ? 'bold' : 'normal',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <span style={{ marginRight: '10px', fontSize: '1.2rem' }}>{item.icon}</span>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Logout Button */}
                <div style={{ padding: '20px', borderTop: '1px solid #eee' }}>
                    <button 
                        onClick={() => setIsLogOffModalOpen(true)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            width: '100%',
                            padding: '12px',
                            border: 'none',
                            background: 'none',
                            color: '#FF4444',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: '500'
                        }}
                    >
                        <span style={{ marginRight: '10px' }}>🚪</span>
                        Sair
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ 
                flex: 1, 
                marginLeft: '250px', // Matches sidebar width
                padding: '40px',
                overflowY: 'auto'
            }}>
                <Outlet />
            </main>

            {/* Log Off Modal */}
            <LogOffModal 
                isOpen={isLogOffModalOpen} 
                onClose={() => setIsLogOffModalOpen(false)} 
                onConfirm={handleLogOff} 
            />
        </div>
    );
};

export default DashboardLayout;
