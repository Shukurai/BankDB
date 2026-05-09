import { createContext, useContext, useState } from 'react'

const RecentClientsContext = createContext(null)

export function RecentClientsProvider({ children }) {
    const [recent, setRecent] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('recentClients') || '[]')
        } catch {
            return []
        }
    })

    const addRecent = (client) => {
        setRecent(prev => {
            const filtered = prev.filter(c => c.id !== client.id)
            const updated = [{ id: client.id, name: client.name }, ...filtered].slice(0, 5)
            localStorage.setItem('recentClients', JSON.stringify(updated))
            return updated
        })
    }

    return (
        <RecentClientsContext.Provider value={{ recent, addRecent }}>
            {children}
        </RecentClientsContext.Provider>
    )
}

export const useRecentClients = () => useContext(RecentClientsContext)
