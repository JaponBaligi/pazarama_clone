import { describe, it, before } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const base = 'http://127.0.0.1:3001'

describe('pazarama API', () => {
  let child

  before(async () => {
    // assume seed already run; start server if health fails
    try {
      const h = await fetch(`${base}/api/health`)
      if (h.ok) return
    } catch {
      /* start */
    }
    child = spawn(
      process.execPath,
      ['--env-file=../.env', 'src/index.js'],
      { cwd: path.join(root, 'server'), stdio: 'ignore', detached: false }
    )
    for (let i = 0; i < 40; i++) {
      try {
        const h = await fetch(`${base}/api/health`)
        if (h.ok) return
      } catch {
        /* retry */
      }
      await sleep(250)
    }
    throw new Error('API did not start')
  })

  it('lists products', async () => {
    const res = await fetch(`${base}/api/catalog/products?pageSize=5`)
    assert.equal(res.status, 200)
    const body = await res.json()
    assert.ok(body.total >= 1)
    assert.ok(Array.isArray(body.items))
    assert.equal(typeof body.items[0].priceKurus, 'number')
    assert.ok(Number.isInteger(body.items[0].priceKurus))
  })

  it('filters by category slug', async () => {
    const res = await fetch(`${base}/api/catalog/products?category=moda`)
    const body = await res.json()
    assert.ok(body.total >= 1)
    assert.ok(body.items.every((p) => p.categorySlug === 'moda'))
  })

  it('login works', async () => {
    const res = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'demo@pazarama.local', password: 'demo1234' }),
    })
    assert.equal(res.status, 200)
    const body = await res.json()
    assert.ok(body.token)
  })

  it('cart and checkout happy path', async () => {
    const login = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'demo@pazarama.local', password: 'demo1234' }),
    }).then((r) => r.json())

    const products = await fetch(`${base}/api/catalog/products?pageSize=1`).then((r) => r.json())
    const detail = await fetch(`${base}/api/catalog/products/${products.items[0].slug}`).then((r) =>
      r.json()
    )
    const variantId = detail.variants[0].id

    const cartRes = await fetch(`${base}/api/cart/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${login.token}`,
      },
      body: JSON.stringify({ variantId, quantity: 1 }),
    })
    assert.equal(cartRes.status, 201)

    const orderRes = await fetch(`${base}/api/orders/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${login.token}`,
      },
      body: JSON.stringify({
        deliveryType: 'home',
        paymentMethod: 'card',
        address: {
          fullName: 'Demo Kullanıcı',
          phone: '05321234567',
          city: 'İstanbul',
          district: 'Beşiktaş',
          line1: 'Test Cad. No:1',
        },
      }),
    })
    assert.equal(orderRes.status, 201)
    const order = await orderRes.json()
    assert.ok(order.orderNumber.startsWith('PZR-'))
    assert.equal(typeof order.totalKurus, 'number')
  })
})
