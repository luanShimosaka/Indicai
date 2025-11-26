import React from 'react';

const Payments = () => {
    return (
        <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '30px', color: '#333' }}>
                Pagamentos
            </h1>

            {/* Summary Cards */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
                <div style={{ 
                    backgroundColor: '#32CD32', 
                    color: 'white', 
                    padding: '30px', 
                    borderRadius: '15px', 
                    flex: 1,
                    minWidth: '250px',
                    boxShadow: '0 10px 20px rgba(50, 205, 50, 0.2)'
                }}>
                    <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '5px' }}>Disponível para Saque</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>R$ 450,00</div>
                    <button style={{ 
                        marginTop: '20px', 
                        backgroundColor: 'white', 
                        color: '#32CD32', 
                        border: 'none', 
                        padding: '10px 20px', 
                        borderRadius: '30px', 
                        fontWeight: 'bold', 
                        cursor: 'pointer' 
                    }}>
                        Solicitar Saque
                    </button>
                </div>

                <div style={{ 
                    backgroundColor: 'white', 
                    padding: '30px', 
                    borderRadius: '15px', 
                    flex: 1,
                    minWidth: '250px',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <div style={{ color: '#777', fontSize: '0.9rem', marginBottom: '5px' }}>Total Já Recebido</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>R$ 1.200,00</div>
                </div>

                <div style={{ 
                    backgroundColor: 'white', 
                    padding: '30px', 
                    borderRadius: '15px', 
                    flex: 1,
                    minWidth: '250px',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <div style={{ color: '#777', fontSize: '0.9rem', marginBottom: '5px' }}>Próximo Pagamento Previsto</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>05/12/2024</div>
                </div>
            </div>

            {/* History Table */}
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
                Histórico de Transações
            </h2>
            <div style={{ backgroundColor: 'white', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Data</th>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Descrição</th>
                            <th style={{ padding: '20px', textAlign: 'left', color: '#666', fontWeight: '600' }}>Status</th>
                            <th style={{ padding: '20px', textAlign: 'right', color: '#666', fontWeight: '600' }}>Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '20px', color: '#555' }}>10/11/2024</td>
                            <td style={{ padding: '20px', color: '#333', fontWeight: '500' }}>Saque via Pix</td>
                            <td style={{ padding: '20px' }}>
                                <span style={{ backgroundColor: '#E8F5E9', color: '#4CAF50', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>Pago</span>
                            </td>
                            <td style={{ padding: '20px', textAlign: 'right', fontWeight: 'bold', color: '#333' }}>- R$ 300,00</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '20px', color: '#555' }}>05/11/2024</td>
                            <td style={{ padding: '20px', color: '#333', fontWeight: '500' }}>Comissão - Empresa ABC</td>
                            <td style={{ padding: '20px' }}>
                                <span style={{ backgroundColor: '#E8F5E9', color: '#4CAF50', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>Confirmado</span>
                            </td>
                            <td style={{ padding: '20px', textAlign: 'right', fontWeight: 'bold', color: '#32CD32' }}>+ R$ 150,00</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '20px', color: '#555' }}>01/11/2024</td>
                            <td style={{ padding: '20px', color: '#333', fontWeight: '500' }}>Comissão - Consultoria XYZ</td>
                            <td style={{ padding: '20px' }}>
                                <span style={{ backgroundColor: '#E8F5E9', color: '#4CAF50', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>Confirmado</span>
                            </td>
                            <td style={{ padding: '20px', textAlign: 'right', fontWeight: 'bold', color: '#32CD32' }}>+ R$ 200,00</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Payments;
