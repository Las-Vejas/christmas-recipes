import { db } from "./index"
import { recipes } from "./schema"
import { eq, desc } from "drizzle-orm"

export function listRecipes() {
  return db.select().from(recipes).orderBy(desc(recipes.id)).all()
}

export function createRecipe(name: string, description: string, category: string, servings: number, prepTimeMinutes: number, cookTimeMinutes: number, difficulty: string, instructions: string, imageUrl?: string) {
  const createdAt = Math.floor(Date.now() / 1000)

  const res = db.insert(recipes).values({
    name,
    description,
    category,
    servings,
    prepTimeMinutes,
    cookTimeMinutes,
    difficulty,
    instructions,
    imageUrl,
    createdAt,
  }).returning({ id: recipes.id }).get()

  return { id: res.id }
} 

export function deleteRecipe(id: number) {
  const res = db.delete(recipes).where(eq(recipes.id, id)).run()
  return res
}