import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

// พิมพ์รายการเมนูทีละบรรทัดด้วย for...of
function printMenu(title: string, items: Coffee[]): void {
  console.log(title)
  for (const { id, name, type, price, available } of items) {
    const status = available ? '' : ' (หมด)'
    console.log(`  ${id}. ${name.padEnd(11)} ${type.padEnd(6)} ${price} บาท${status}`)
  }
}

// ข้อความจาก error ที่ catch ได้ (ชนิดเป็น unknown)
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

// เรียกงานที่อาจ throw แล้วพิมพ์ผลแทนการให้โปรแกรมหยุด
function attempt(label: string, task: () => string): void {
  try {
    console.log(`${label}: ${task()}`)
  } catch (error) {
    console.log(`${label}: ไม่สำเร็จ - ${messageOf(error)}`)
  }
}

const matcha: Coffee = { id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true }

console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')
const menu: Coffee[] = [...initialMenu]
printMenu('เมนูที่พร้อมขาย:', listAvailable(menu))
console.log('ค้นหา id 2:', findCoffee(menu, 2)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 9:', findCoffee(menu, 9)?.name ?? 'ไม่พบ')
attempt('ออร์เดอร์ [1, 2, 2]', () => `${orderTotal(menu, [1, 2, 2])} บาท`)
attempt('ออร์เดอร์ [3]', () => `${orderTotal(menu, [3])} บาท`)
attempt('ออร์เดอร์ [9]', () => `${orderTotal(menu, [9])} บาท`)
attempt('เพิ่ม Matcha', () => {
  addCoffee(menu, matcha)
  return 'สำเร็จ'
})
attempt('เพิ่ม Matcha ซ้ำ', () => {
  addCoffee(menu, matcha)
  return 'สำเร็จ'
})
console.log('ลบ id 1:', removeCoffee(menu, 1), '| ลบ id 1 ซ้ำ:', removeCoffee(menu, 1))
printMenu('เมนูทั้งหมดหลังเพิ่ม/ลบ:', menu)
console.log('ราคาเฉลี่ย:', averagePrice(menu).toFixed(2), 'บาท')

console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const shop = new CoffeeMenu(initialMenu)
printMenu('เมนูที่พร้อมขาย:', shop.listAvailable())
printMenu('เมนูแบบเย็น:', shop.listByType('iced'))
console.log('ค้นหา id 4:', shop.findById(4)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 9:', shop.findById(9)?.name ?? 'ไม่พบ')
attempt('ออร์เดอร์ [2, 4, 4]', () => `${shop.orderTotal([2, 4, 4])} บาท`)
attempt('ออร์เดอร์ [3, 9]', () => `${shop.orderTotal([3, 9])} บาท`)
attempt('เพิ่ม Matcha', () => {
  shop.add(matcha)
  return `สำเร็จ มี ${shop.count} เมนู`
})
attempt('เพิ่ม Matcha ซ้ำ', () => {
  shop.add(matcha)
  return 'สำเร็จ'
})
console.log('ลบ id 3:', shop.remove(3), '| ลบ id 3 ซ้ำ:', shop.remove(3), '| เหลือ', shop.count, 'เมนู')
console.log('ราคาเฉลี่ย:', shop.averagePrice().toFixed(2), 'บาท')

console.log('initialMenu ยังมี', initialMenu.length, 'เมนู (ไม่ถูกแก้ไข)')