import React from 'react';

const Indications = () => {
    const indications = [
        { id: 1, name: 'Empresa ABC Ltda', contact: 'Carlos Silva', date: '25/11/2024', status: 'Aprovado', value: 'R$ 150,00' },
        { id: 2, name: 'Tech Solutions', contact: 'Ana Souza', date: '24/11/2024', status: 'Em Análise', value: '-' },
        { id: 3, name: 'Mercado do Bairro', contact: 'João Pereira', date: '22/11/2024', status: 'Rejeitado', value: '-' },
        { id: 4, name: 'Consultoria XYZ', contact: 'Mariana Lima', date: '20/11/2024', status: 'Aprovado', value: 'R$ 200,00' },
        { id: 5, name: 'Padaria Pão Quente', contact: 'Roberto Alves', date: '18/11/2024', status: 'Aprovado', value: 'R$ 100,00' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Aprovado': return '#4CAF50';
            case 'Em Análise': return '#DAA520';
            case 'Rejeitado': return '#FF4444';
            default: return '#999';
        }
    };

    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '30px', color: '#333' }}>
                Minhas Indicações
            </h1>

            <div style={{ backgroundColor: 'white', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Empresa / Pessoa</th>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Contato</th>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Data</th>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Status</th>
                            <th style={{ padding: '20px', textAlign: 'right', color: '#666', fontWeight: '600' }}>Comissão Estimada</th>
                        </tr>
                    </thead>
                    <tbody>
                        {indications.map((item) => (
                            <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '20px', color: '#333', fontWeight: '500' }}>{item.name}</td>
                                <td style={{ padding: '20px', color: '#555' }}>{item.contact}</td>
                                <td style={{ padding: '20px', color: '#777' }}>{item.date}</td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ 
                                        backgroundColor: `${getStatusColor(item.status)}20`, 
                                        color: getStatusColor(item.status),
                                        padding: '5px 12px',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem',
                                        fontWeight: 'bold'
                                    }}>
                                        {item.status}
                                    </span>
                                </td>
                                <td style={{ padding: '20px', textAlign: 'right', fontWeight: 'bold', color: item.status === 'Aprovado' ? '#32CD32' : '#999' }}>
                                    {item.value}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Indications;
