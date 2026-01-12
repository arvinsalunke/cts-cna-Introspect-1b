import express from 'express'
import bodyParser from 'body-parser'

const app = express()
app.use(bodyParser.json())

app.post('/dapr/subscribe', (_req, res) => {
  res.json([
    {
      pubsubname: 'orders-pubsub',
      topic: 'product-created',
      route: '/orders',
    },
  ])
})

app.post('/orders', (req, res) => {
  console.log('🛒 Order received:', req.body)
  res.status(200).send('Order processed')
})

app.listen(3001, () => console.log('OrderService listening on port 3001'))
