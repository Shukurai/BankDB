import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import ClientsPage from './pages/ClientsPage'
import ClientPage from './pages/ClientPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <nav className="sidebar">
          <h2>BankDB</h2>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/clients">Clients</NavLink>
        </nav>
        <main className="content">
          <Routes>
            import DashboardPage from './pages/DashboardPage'

            // в Routes:
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/" element={<DashboardPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/clients/:id" element={<ClientPage />} />
            <Route path="/" element={<ClientsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App