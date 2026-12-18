import { Hono } from "hono";

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', price: 50, type: 'hot', available: true },
  { id: 2, name: 'Latte', price: 70, type: 'iced', available: true },
  { id: 3, name: 'Mocha', price: 70, type: 'frappe', available: false },
  { id: 4, name: 'Americano', price: 55, type: 'iced', available: true },
  { id: 5, name: 'Cappuccino', price: 60, type: 'hot', available: true },
]

let nextId = 6;

// ทุก endpoint อยู่ใต้ /api
export const app = new Hono()
    .get("/api/coffees", (c) => c.json(initialMenu))
    .get("/api/coffees/:id",
        (c) => {
            const id = Number(c.req.param("id"))
            console.log(initialMenu[id])
            // ต้องใช้ .find() เพื่อค้นหา item จากค่าของ attribute
            const coffee = initialMenu.find((item)=>item.id === id) 
            if (!coffee) return c.json({error: `ไม่พบกาแฟ id ${id}`}, 404)
            return c.json(coffee, 200)
        }
    )
    // ทำต่อ วันที่ 18 ธ.ค. 
    .post("/api/coffees", async (c) => {
      const body = await c.req.json<Partial<Coffee>>()
      console.log(body)
      if (!body.name || !body.type || !body.price) 
        return c.json({ error: 'กรุณาส่ง name, type และ price' }, 400)
      
      const coffee:Coffee = {id: nextId++, name: body.name, price : body.price, type: 'hot', available: true }
      initialMenu.push(coffee)
      return c.json(coffee, 201)
    })
    