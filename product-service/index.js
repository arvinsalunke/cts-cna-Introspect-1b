import express from 'express'
import bodyParser from 'body-parser'
import fetch from 'node-fetch'

const app = express()
app.use(bodyParser.json())

const DAPR_PORT = process.env.DAPR_HTTP_PORT || 3500
const PUBSUB = 'orders-pubsub'
const TOPIC = 'product-created'

app.post('/product', async (req, res) => {
  const product = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price,
  }

  await fetch(`http://localhost:${DAPR_PORT}/v1.0/publish/${PUBSUB}/${TOPIC}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })

  console.log('📦 Published product:', product)
  res.json({ status: 'published', product })
})

app.listen(3000, () => console.log('ProductService running on port 3000'))
