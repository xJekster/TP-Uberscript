export type Meal = {
  id: number
  name: string
  calories: number
  price: number
}

export type Order = {
  id: number
  meals: Meal[]
  total: number
}

export type MealDraft = Partial<Meal>

export async function fetchMeals(): Promise<Meal[]> {

  try {

    const response = await fetch("https://keligmartin.github.io/api/meals.json")

    if (!response.ok) {
      throw new Error("API error")
    }

    const data: Meal[] = await response.json()

    return data

  } catch (error) {

    console.error("Erreur lors du chargement des repas")

    return []
  }

}