const express = require('express')
const router = express.Router()
const prisma = require('../prisma/client')

router.get('/transactions', async (req, res) => {
    const { from, to } = req.query

    const where = {}
    if (from || to) {
        where.createdAt = {}
        if (from) where.createdAt.gte = new Date(from)
        if (to) where.createdAt.lte = new Date(to)
    }

    const transactions = await prisma.transaction.findMany({
        where,
        include: {
            sender: { select: { name: true } },
            receiver: { select: { name: true } }
        },
        orderBy: { createdAt: 'desc' }
    })

    const total = transactions.reduce((sum, t) => sum + t.amount, 0)

    // Предыдущий период
    let prevTotal = null
    if (from) {
        const fromDate = new Date(from)
        const now = to ? new Date(to) : new Date()
        const periodMs = now - fromDate

        const prevFrom = new Date(fromDate - periodMs)
        const prevTo = fromDate

        const prevTransactions = await prisma.transaction.findMany({
            where: {
                createdAt: { gte: prevFrom, lte: prevTo }
            }
        })
        prevTotal = prevTransactions.reduce((sum, t) => sum + t.amount, 0)
    }

    res.json({ transactions, total, count: transactions.length, prevTotal })
})

module.exports = router