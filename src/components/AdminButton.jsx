import { useAdmin } from "../api/bank"
import { useState } from 'react'


const AdminButton = ({ onSuccess }) => {
    const [open, setOpen] = useState(false)
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login } = useAdmin()

    const handleSubmit = async () => {
        const ok = await login(password)
        if (ok) {
            setOpen(false)
            window.location.reload()
        }
        else setError('Wrong password')
    }

    return (
        <>
            <button className="btn-login-admin" onClick={() => open ? setOpen(false) : setOpen(true)}>Admin</button>
            
            <div className={`modal ${open ? 'transside' : ''}`}>
                <p>Enter password</p>
                <input
                    className="input-password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                />
                {error && <p className="error">{error}</p>}
                <button className="btn-submit-password" onClick={handleSubmit}>Login</button>
            </div>
            
        </>
    )
}

export default AdminButton