export type CoffeeType = "hot" | "iced" | "frappe";

export interface Coffee {
  id: number;
  name: string;
  price: number;
  type: CoffeeType;
  description: string;
  available: boolean;
}

export type NewCoffee = Omit<Coffee, "id">;

export interface CoffeeRepository {
  findAll(): Promise<Coffee[]>;
  findById(id: number): Promise<Coffee | undefined>;
  create(data: NewCoffee): Promise<Coffee>;
  update(id: number, data: Partial<NewCoffee>): Promise<Coffee | undefined>;
  remove(id: number): Promise<boolean>;
}

export class CoffeeService implements CoffeeRepository {
  private coffees: Coffee[] = [];
  private nextId = 1;

  constructor(initialCoffees: NewCoffee[] = []) {
    for (const data of initialCoffees) {
      this.coffees.push({ id: this.nextId++, ...data });
    }
  }

  async findAll(): Promise<Coffee[]> {
    return await this.coffees;
  }
  async findById(id: number): Promise<Coffee | undefined> {
    return await this.coffees.find((u) => u.id === id);
  }

  async create(data: NewCoffee): Promise<Coffee> {
    const coffee: Coffee = { id: this.nextId++, ...data };
    await this.coffees.push(coffee);
    return coffee;
  }

  async update(
    id: number,
    data: Partial<NewCoffee>,
  ): Promise<Coffee | undefined> {
    const coffee = await this.coffees.find((u) => u.id === id);
    if (!coffee) return undefined;
    if (data.name) coffee.name = data.name;
    if (data.type) coffee.type = data.type;
    if (data.price !== undefined) coffee.price = data.price;
    if (data.description) coffee.description = data.description;
    if (data.available !== undefined) coffee.available = data.available;
    return coffee
  }
  async remove(id: number): Promise<boolean>{
    const index = await this.coffees.findIndex((u) => u.id === id);
    if (index === -1) return false
    await this.coffees.splice(index, 1)
    return true
  }
}
