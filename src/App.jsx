import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { RecentClientsProvider, useRecentClients } from './context/RecentClientsContext'
import ClientsPage from './pages/ClientsPage'
import ClientPage from './pages/ClientPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

function Sidebar() {
    const { recent } = useRecentClients()
    return (
        <nav className="sidebar">
            <h2>BankDB</h2>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/clients">Clients</NavLink>
            <h4>Recent</h4>
            {recent.map(c => (
                <NavLink key={c.id} to={`/clients/${c.id}`}>{c.name}</NavLink>
            ))}
        </nav>
    )
}

function App() {
    return (
        <BrowserRouter>
            <RecentClientsProvider>
                <div className="layout">
                    <Sidebar />
                    <main className="content">
                        <Routes>
                            <Route path="/" element={<DashboardPage />} />
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/clients" element={<ClientsPage />} />
                            <Route path="/clients/:id" element={<ClientPage />} />
                        </Routes>
                    </main>
                </div>
            </RecentClientsProvider>
        </BrowserRouter>
    )
}

export default App
