import React from 'react';

const StatCard = ({ title, value, color, icon }) => (
    <div style={{
        backgroundColor: 'white',
        padding: '25px',
        borderRadius: '15px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        flex: 1,
        minWidth: '200px'
    }}>
        <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            backgroundColor: `${color}20`, // 20% opacity
            color: color,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '1.8rem',
            marginRight: '20px'
        }}>
            {icon}
        </div>
        <div>
            <div style={{ color: '#777', fontSize: '0.9rem', marginBottom: '5px' }}>{title}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#333' }}>{value}</div>
        </div>
    </div>
);

const DashboardHome = () => {
    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px', color: '#333' }}>
                Olá, Yan! 👋
            </h1>
            <p style={{ color: '#666', marginBottom: '40px' }}>
                Aqui está o resumo das suas indicações e ganhos.
            </p>

            {/* Stats Grid */}
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
                <StatCard 
                    title="Total de Indicações" 
                    value="12" 
                    color="#32CD32" 
                    icon="👥" 
                />
                <StatCard 
                    title="Em Análise" 
                    value="4" 
                    color="#DAA520" 
                    icon="⏳" 
                />
                <StatCard 
                    title="Aprovadas" 
                    value="8" 
                    color="#4CAF50" 
                    icon="✅" 
                />
                <StatCard 
                    title="Ganhos Totais" 
                    value="R$ 450,00" 
                    color="#2196F3" 
                    icon="💰" 
                />
            </div>

            {/* Recent Activity Section (Placeholder) */}
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
                    Indicações Recentes
                </h2>
                <div style={{ color: '#888', fontStyle: 'italic' }}>
                    Nenhuma atividade recente para mostrar.
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
