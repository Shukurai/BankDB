const express = require('express')
const cors = require('cors')
require('dotenv').config()

const clientsRouter = require('./routes/clients')

const app = express()
app.use(cors())
app.use(express.json())

const statsRouter = require('./routes/stats')
app.use('/api/stats', statsRouter)

const authRouter = require('./routes/auth')
app.use('/api/auth', authRouter)

app.use('/api/clients', clientsRouter)

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})