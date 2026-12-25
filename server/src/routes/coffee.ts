import { Hono } from "hono";
import {
  CoffeeService,
  type CoffeeType,
  type CoffeeRepository,
  type NewCoffee,
  type Coffee,
} from "../services/CoffeeService.ts";

export const initialMenu: Coffee[] = [
  {
    id: 1,
    name: "Espresso",
    price: 50,
    type: "hot",
    description: "Espresso italian style",
    available: true,
  },
  //   { id: 2, name: 'Latte', price: 70, type: 'iced', available: true },
  //   { id: 3, name: 'Mocha', price: 70, type: 'frappe', available: false },
  //   { id: 4, name: 'Americano', price: 55, type: 'iced', available: true },
  //   { id: 5, name: 'Cappuccino', price: 60, type: 'hot', available: true },
];

const coffeeService: CoffeeRepository = new CoffeeService(initialMenu);

export const coffeeRoute = new Hono()
  .get("/", async (c) => {
    return c.json(await coffeeService.findAll());
  })
  .get("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const coffee = await coffeeService.findById(id)
    if (!coffee) return c.json({ error: 'ไม่พบผู้ใช้' }, 404)
    return c.json(coffee);
  })
  .post("/", async (c) => {
    const body = await c.req.json<Partial<Coffee>>();
    console.log(body);
    if (!body.name || !body.type || !body.price || !body.description)
      return c.json(
        { error: "กรุณาส่ง name, type, description และ price" },
        400,
      );
    if (body.available === undefined) body.available = false;
    const coffee: NewCoffee = {
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description,
      available: body.available,
    };

    return c.json(await coffeeService.create(coffee));
  })
  .patch("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const body = await c.req.json<Partial<Coffee>>();

    if (body.available === undefined) body.available = false;
    const data: Partial<NewCoffee> = {
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description,
      available: body.available,
    };
    // find item by id
    return c.json(await coffeeService.update(id, data));
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    
    const result = await coffeeService.remove(id)
    if (!result) return c.json({ message: `ไม่มีเมนู id ${id}` }, 404);
    return c.body(null, 204);
  });
