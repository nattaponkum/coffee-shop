import { describe, it, expect } from 'vitest'
import { app, type Coffee } from '../app.ts'

// app.request() ส่ง Request เข้า app โดยตรง ไม่ต้องเปิด server จริง
function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('GET /api/coffees', () => {
  it('แสดงเมนูทั้งหมด', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })
  it('แสดงเมนู id เดี่ยว', async () => {
    const res = await app.request('/api/coffees/1')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(false)
  })
})

describe('POST then GET /api/coffees', () => {
  it('POST เมนูใหม่ then GET', async () => {
    const res = await sendJson(
        'POST',
        '/api/coffees',
        { "name": "Espresso", "price": 50, "type": "hot", "available": true }
    )
    const created = (await res.json()) as Coffee
    expect(res.status).toBe(201)
    expect(Array.isArray(created)).toBe(false)
    
    
    const resCreated = await app.request(`/api/coffees/${created.id}`)
    expect(resCreated.status).toBe(200)
    expect(Array.isArray(await resCreated.json())).toBe(false)

  })
})