const express = require('express')
const router = express.Router()
const prisma = require('../prisma/client')

// Все клиенты
router.get('/', async (req, res) => {
    const clients = await prisma.client.findMany({
        orderBy: { createdAt: 'desc' }
    })
    res.json(clients)
})

// Один клиент + его транзакции
router.get('/:id', async (req, res) => {
    const client = await prisma.client.findUnique({
        where: { id: Number(req.params.id) },
        include: {
            sentTransactions: { include: { receiver: true } },
            receivedTransactions: { include: { sender: true } }
        }
    })
    if (!client) return res.status(404).json({ error: 'Клиент не найден' })
    res.json(client)
})

// Заблокировать
router.post('/:id/block', async (req, res) => {
    const client = await prisma.client.update({
        where: { id: Number(req.params.id) },
        data: { status: 'BLOCKED' }
    })
    res.json(client)
})

// Разблокировать
router.post('/:id/unblock', async (req, res) => {
    const client = await prisma.client.update({
        where: { id: Number(req.params.id) },
        data: { status: 'ACTIVE' }
    })
    res.json(client)
})

// Пометить подозрительным
router.post('/:id/suspicious', async (req, res) => {
    const client = await prisma.client.update({
        where: { id: Number(req.params.id) },
        data: { status: 'SUSPICIOUS' }
    })
    res.json(client)
})

// Пополнить баланс
router.post('/:id/deposit', async (req, res) => {
    const { amount } = req.body
    const client = await prisma.client.update({
        where: { id: Number(req.params.id) },
        data: { balance: { increment: amount } }
    })
    res.json(client)
})

module.exports = router