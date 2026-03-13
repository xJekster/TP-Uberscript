import { fetchMeals, Meal } from "./meals"
import { User } from "./user"

const mealList = document.getElementById("mealList") as HTMLUListElement

const user = new User(1, "Bob", 30)

function displayWallet() {

  let walletDiv = document.getElementById("wallet")

  if (!walletDiv) {

    walletDiv = document.createElement("div")
    walletDiv.id = "wallet"
    document.body.prepend(walletDiv)

  }

  walletDiv.innerText = `Portefeuille : ${user.wallet} €`

}

function displayOrders() {

  let history = document.getElementById("history")

  if (!history) {

    history = document.createElement("div")
    history.id = "history"
    document.body.appendChild(history)

  }

  history.innerHTML = "<h3>Historique</h3>"

  user.orders.forEach(order => {

    const div = document.createElement("div")

    div.innerText = `Commande ${order.id} - ${order.total}€`

    history!.appendChild(div)

  })

}

function createMealElement(meal: Meal) {

  const li = document.createElement("li")

  li.className = "list-group-item d-flex justify-content-between align-items-center"

  li.innerText = `${meal.name} - ${meal.price}€`

  const button = document.createElement("button")

  button.className = "btn btn-sm btn-primary"

  button.innerText = "Commander"

  button.onclick = () => {

    try {

      user.orderMeal(meal)

      displayWallet()
      displayOrders()

    } catch (error) {

      alert(error)

    }

  }

  li.appendChild(button)

  mealList.appendChild(li)

}

async function init() {

  const meals = await fetchMeals()

  meals.forEach(createMealElement)

  displayWallet()

  displayOrders()

}

init()