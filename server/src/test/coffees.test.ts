import { describe, it, expect } from 'vitest'
// import { app, type Coffee } from '../app.ts'
import { CoffeeService } from '../services/CoffeeService.ts'


describe('CoffeeService (in-memory)', () => {
  it('แสดงเมนูทั้งหมด', async () => {
    const service = new CoffeeService([{ "name": "Espresso", "price": 50, "type": "hot", "available": true,  "description": "Italian Style" }])
    expect(await service.findAll()).toEqual(
      [{"id": 1, "name": "Espresso", "price": 50, "type": "hot", "available": true,  "description": "Italian Style" }]
    )
  }) 
})