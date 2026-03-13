import { Meal, Order } from "./meals"

export class TropPauvreErreur extends Error {

  constructor(wallet: number, price: number) {
    super(`Fonds insuffisants. Wallet: ${wallet}€, Prix: ${price}€`)
  }

}

export class User {

  id: number
  name: string
  wallet: number
  orders: Order[]

  constructor(id: number, name: string, wallet: number) {

    this.id = id
    this.name = name
    this.wallet = wallet
    this.orders = this.loadOrders()

  }

  orderMeal(meal: Meal) {

    if (this.wallet < meal.price) {
      throw new TropPauvreErreur(this.wallet, meal.price)
    }

    this.wallet -= meal.price

    const order: Order = {
      id: Date.now(),
      meals: [meal],
      total: meal.price
    }

    this.orders.push(order)

    this.saveOrders()

  }

  saveOrders() {

    localStorage.setItem("orders", JSON.stringify(this.orders))

  }

  loadOrders(): Order[] {

    const data = localStorage.getItem("orders")

    if (!data) return []

    return JSON.parse(data)

  }

}