import { Hono } from 'hono'
import { CoffeeService, type CoffeeType, type CoffeeRepository , type NewCoffee, type Coffee} from '../services/CoffeeService.ts'

export const initialMenu: Coffee[] = [
  {id: 1, description: 'Espresso italian style' , name: 'Espresso', price: 50, type: 'hot', available: true }
//   { id: 2, name: 'Latte', price: 70, type: 'iced', available: true },
//   { id: 3, name: 'Mocha', price: 70, type: 'frappe', available: false },
//   { id: 4, name: 'Americano', price: 55, type: 'iced', available: true },
//   { id: 5, name: 'Cappuccino', price: 60, type: 'hot', available: true },
]

const coffeeService: CoffeeRepository = new CoffeeService(initialMenu)

export const coffeeRoute = new Hono()
    .get('/', async (c)=> {
        return c.json(await coffeeService.findAll())
    })

