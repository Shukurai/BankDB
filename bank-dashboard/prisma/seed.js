const prisma = require('./client')

async function main() {
    // Очищаем старые данные
    await prisma.transaction.deleteMany()
    await prisma.client.deleteMany()

    const clients = await Promise.all([
        prisma.client.create({ data: { name: 'John Smith', email: 'john@mail.com', phone: '+1 900 123 45 67', balance: 150000, status: 'ACTIVE' } }),
        prisma.client.create({ data: { name: 'Maria Johnson', email: 'maria@mail.com', phone: '+1 900 987 65 43', balance: 75000, status: 'SUSPICIOUS' } }),
        prisma.client.create({ data: { name: 'Alex Brown', email: 'alex@mail.com', phone: '+1 900 555 44 33', balance: 0, status: 'BLOCKED' } }),
        prisma.client.create({ data: { name: 'Sarah Davis', email: 'sarah@mail.com', phone: '+1 900 111 22 33', balance: 230000, status: 'ACTIVE' } }),
        prisma.client.create({ data: { name: 'Mike Wilson', email: 'mike@mail.com', phone: '+1 900 444 55 66', balance: 12000, status: 'ACTIVE' } }),
    ])

    const ids = clients.map(c => c.id)

    // Генерируем 50 транзакций за последний год
    const transactions = []
    for (let i = 0; i < 150; i++) {
        const senderIdx = Math.floor(Math.random() * ids.length)
        let receiverIdx = Math.floor(Math.random() * ids.length)
        while (receiverIdx === senderIdx) {
            receiverIdx = Math.floor(Math.random() * ids.length)
        }

        const daysAgo = Math.floor(Math.random() * 365)
        const createdAt = new Date(Date.now() - daysAgo * 86400000)
        const amount = Math.floor(Math.random() * 9000) + 500

        transactions.push({
            senderId: ids[senderIdx],
            receiverId: ids[receiverIdx],
            amount,
            createdAt
        })
    }

    await prisma.transaction.createMany({ data: transactions })

    console.log('Done!')
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())