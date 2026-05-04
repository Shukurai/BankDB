function StatusBadge({ status }) {
    const styles = {
        ACTIVE: { background: '#1a7a3a', color: '#fff' },
        BLOCKED: { background: '#7a1a1a', color: '#fff' },
        SUSPICIOUS: { background: '#7a5a1a', color: '#fff' },
    }

    const labels = {
        ACTIVE: 'Active',
        BLOCKED: 'Blocked',
        SUSPICIOUS: 'Suspicious',
    }

    return (
        <span style={{
            ...styles[status],
            padding: '4px 10px',
            borderRadius: '12px',
            fontSize: '0.8rem',
            fontWeight: 'bold'
        }}>
            {labels[status]}
        </span>
    )
}

export default StatusBadge