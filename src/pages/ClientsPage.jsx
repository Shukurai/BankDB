import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getClients } from '../api/bank'
import StatusBadge from '../components/StatusBadge'

function ClientsPage() {
    const [clients, setClients] = useState([])
    const [loading, setLoading] = useState(true)
    const [sortField, setSortField] = useState(null)
    const [sortDir, setSortDir] = useState('asc')
    const navigate = useNavigate()

    useEffect(() => {
        getClients().then(data => {
            setClients(data)
            setLoading(false)
        })
    }, [])

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDir(prev => prev === 'asc' ? 'desc' : 'asc')
        } else {
            setSortField(field)
            setSortDir('asc')
        }
    }

    const sorted = [...clients].sort((a, b) => {
        if (!sortField) return 0
        const valA = a[sortField]
        const valB = b[sortField]
        if (valA < valB) return sortDir === 'asc' ? -1 : 1
        if (valA > valB) return sortDir === 'asc' ? 1 : -1
        return 0
    })

    if (loading) return <p className="loading">Loading...</p>

    return (
        <div className="page">
            <h1>Clients</h1>
            <table className="clients-table">
                <thead>
                    <tr>
                        {[
                            { label: 'Name', field: 'name' },
                            { label: 'Email', field: 'email' },
                            { label: 'Balance', field: 'balance' },
                            { label: 'Status', field: 'status' },
                        ].map(col => (
                            <th
                                key={col.field}
                                onClick={() => handleSort(col.field)}
                                className="sortable-th"
                            >
                                {col.label}
                                {sortField === col.field ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕'}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sorted.map(client => (
                        <tr
                            key={client.id}
                            onClick={() => navigate(`/clients/${client.id}`)}
                            className={`row-${client.status.toLowerCase()}`}
                        >
                            <td>{client.name}</td>
                            <td>{client.email}</td>
                            <td>{client.balance.toLocaleString('en-US')} €</td>
                            <td><StatusBadge status={client.status} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ClientsPage