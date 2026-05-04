import { useEffect, useState } from 'react'
import { getStats } from '../api/bank'

const PRESETS = {
    week: { label: 'Last 7 days', days: 7 },
    month: { label: 'Last 30 days', days: 30 },
    year: { label: 'Last year', days: 365 },
    all: { label: 'All time', days: null },
}

function DashboardPage() {
    const [data, setData] = useState(null)
    const [preset, setPreset] = useState('month')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        const { days } = PRESETS[preset]
        const from = days
            ? new Date(Date.now() - days * 86400000).toISOString()
            : null

        getStats(from, null).then(d => {
            setData(d)
            setLoading(false)
        })
    }, [preset])

    const getDiff = () => {
        if (data.prevTotal === null) return null
        if (data.prevTotal === 0) return null
        const diff = ((data.total - data.prevTotal) / data.prevTotal * 100).toFixed(1)
        return diff
    }

    return (
        <div className="page">
            <h1>Dashboard</h1>

            <div className="preset-tabs">
                {Object.entries(PRESETS).map(([key, { label }]) => (
                    <button
                        key={key}
                        className={`preset-btn ${preset === key ? 'active' : ''}`}
                        onClick={() => setPreset(key)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {loading ? <p className="loading">Loading...</p> : (
                <>
                    <div className="stat-card">
                        <span>Total volume</span>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                            <strong>{data.total.toLocaleString('en-US')} €</strong>
                            {getDiff() !== null && (
                                <span style={{
                                    color: getDiff() >= 0 ? '#55e088' : '#e05555',
                                    fontSize: '0.85rem'
                                }}>
                                    {getDiff() >= 0 ? '▲' : '▼'} {Math.abs(getDiff())}%
                                </span>
                            )}
                        </div>
                    </div>

                    <h2>Transactions</h2>
                    <table className="clients-table">
                        <thead>
                            <tr>
                                <th>From</th>
                                <th>To</th>
                                <th>Amount</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.transactions.map(t => (
                                <tr key={t.id}>
                                    <td>{t.sender.name}</td>
                                    <td>{t.receiver.name}</td>
                                    <td>{t.amount.toLocaleString('en-US')} €</td>
                                    <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
        </div>
    )
}

export default DashboardPage