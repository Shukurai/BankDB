
import { useState } from 'react'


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

export const addBalance = (id, amount) =>
    fetch(`${BASE}/clients/${id}/deposit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
    }).then(r => r.json())


export const useAdmin = () => {
    const [isAdmin, setIsAdmin] = useState(
        localStorage.getItem('isAdmin') === 'true'
    )

    const login = async (password) => {
        const res = await fetch(`${BASE}/auth/admin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password })
        })
        if (res.ok) {
            localStorage.setItem('isAdmin', 'true')
            setIsAdmin(true)
            return true
        }
        return false
    }

    const logout = () => {
        localStorage.removeItem('isAdmin')
        setIsAdmin(false)
        window.location.reload()
    }

    return { isAdmin, login, logout }
}