const express = require('express')
const router = express.Router()

router.post('/admin', (req, res) => {
    const { password } = req.body
    if (password === process.env.ADMIN_PASSWORD) {
        res.json({ success: true })
    } else {
        res.status(401).json({ error: 'Wrong password' })
    }
})

module.exports = router