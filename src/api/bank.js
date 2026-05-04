const BASE = 'http://localhost:3001/api'

export const getClients = () =>
    fetch(`${BASE}/clients`).then(r => r.json())

export const getClient = (id) =>
    fetch(`${BASE}/clients/${id}`).then(r => r.json())

export const blockClient = (id) =>
    fetch(`${BASE}/clients/${id}/block`, { method: 'POST' }).then(r => r.json())

export const unblockClient = (id) =>
    fetch(`${BASE}/clients/${id}/unblock`, { method: 'POST' }).then(r => r.json())

export const markSuspicious = (id) =>
    fetch(`${BASE}/clients/${id}/suspicious`, { method: 'POST' }).then(r => r.json())

export const getStats = (from, to) => {
    const params = new URLSearchParams()
    if (from) params.append('from', from)
    if (to) params.append('to', to)
    return fetch(`${BASE}/stats/transactions?${params}`).then(r => r.json())
}