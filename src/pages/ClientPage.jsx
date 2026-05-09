import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getClient, blockClient, unblockClient, markSuspicious } from '../api/bank'
import StatusBadge from '../components/StatusBadge'
import { useRecentClients } from '../context/RecentClientsContext'

function ClientPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [client, setClient] = useState(null)
    const [loading, setLoading] = useState(true)
    const { addRecent } = useRecentClients()

    useEffect(() => {
        getClient(id).then(data => {
            setClient(data)
            setLoading(false)
            addRecent({ id: data.id, name: data.name })
        })
    }, [id])

    const handleBlock = async () => {
        const updated = await blockClient(client.id)
        setClient(prev => ({ ...prev, status: updated.status }))
    }

    const handleUnblock = async () => {
        const updated = await unblockClient(client.id)
        setClient(prev => ({ ...prev, status: updated.status }))
    }

    const handleSuspicious = async () => {
        const updated = await markSuspicious(client.id)
        setClient(prev => ({ ...prev, status: updated.status }))
    }

    if (loading) return <p className="loading">Loading...</p>

    return (
        <div className="page">
            <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

            <div className="client-header">
                <div>
                    <h1>{client.name}</h1>
                    <p className="client-email">{client.email}</p>
                    {client.phone && <p className="client-phone">{client.phone}</p>}
                </div>
                <StatusBadge status={client.status} />
            </div>

            <div className="client-balance">
                <span>Balance</span>
                <strong>{client.balance.toLocaleString('en-US')} €</strong>
            </div>

            <div className="client-actions">
                {client.status !== 'BLOCKED' && (
                    <button className="btn btn-danger" onClick={handleBlock}>Block</button>
                )}
                {client.status === 'BLOCKED' && (
                    <button className="btn btn-success" onClick={handleUnblock}>Unblock</button>
                )}
                {client.status !== 'SUSPICIOUS' && (
                    <button className="btn btn-warning" onClick={handleSuspicious}>Mark Suspicious</button>
                )}
            </div>

            <h2>Transactions</h2>
            <table className="clients-table">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Counterparty</th>
                        <th>Amount</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {client.sentTransactions.map(t => (
                        <tr key={t.id}>
                            <td style={{ color: '#e05555' }}>Sent</td>
                            <td>{t.receiver.name}</td>
                            <td>- {t.amount.toLocaleString('en-US')} €</td>
                            <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                    {client.receivedTransactions.map(t => (
                        <tr key={t.id}>
                            <td style={{ color: '#55e088' }}>Received</td>
                            <td>{t.sender.name}</td>
                            <td>+ {t.amount.toLocaleString('en-US')} €</td>
                            <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ClientPage