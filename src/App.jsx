import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { RecentClientsProvider, useRecentClients } from './context/RecentClientsContext'
import { useAdmin } from "./api/bank.js"
import ClientsPage from './pages/ClientsPage'
import ClientPage from './pages/ClientPage'
import DashboardPage from './pages/DashboardPage'
import InfoPage from './pages/InfoPage.jsx'
import './App.css'
import AdminButton from './components/AdminButton.jsx'

function Sidebar() {
  const { isAdmin, logout } = useAdmin()
  const { recent } = useRecentClients()

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h2>BankDB</h2>
        {isAdmin
          ? <button className='btn-logout' onClick={logout}>Logout </button>
          : <AdminButton />
        }
      </div>
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/clients">Clients</NavLink>
      <NavLink to="/info">Info</NavLink>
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
                            <Route path="/info" element={<InfoPage />} />
                        </Routes>
                    </main>
                </div>
            </RecentClientsProvider>
        </BrowserRouter>
    )
}

export default App
