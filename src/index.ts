import { Hono } from "hono"
import { listRecipes, createRecipe, deleteRecipe } from "./db/queries"

const app = new Hono()

app.get("/api/recipes", (c) => c.json(listRecipes()))

app.post("/api/recipes", async (c) => {
  const body = await c.req.json().catch(() => null)
  const name = (body?.name ?? "").toString().trim()
  const description = (body?.description ?? "").toString().trim()
  const category = (body?.category ?? "").toString().trim()
  const servings = Number(body?.servings)
  const prepTimeMinutes = Number(body?.prepTimeMinutes)
  const cookTimeMinutes = Number(body?.cookTimeMinutes)
  const difficulty = (body?.difficulty ?? "").toString().trim()
  const instructions = (body?.instructions ?? "").toString().trim()
  const imageUrl = body?.imageUrl ? body.imageUrl.toString().trim() : undefined

  if (!name) return c.json({ error: "name is required" }, 400)
  if (!category) return c.json({ error: "category is required" }, 400)
  if (!Number.isFinite(servings)) return c.json({ error: "servings is required" }, 400)
  if (!Number.isFinite(prepTimeMinutes)) return c.json({ error: "prepTimeMinutes is required" }, 400)
  if (!Number.isFinite(cookTimeMinutes)) return c.json({ error: "cookTimeMinutes is required" }, 400)
  if (!difficulty) return c.json({ error: "difficulty is required" }, 400)
  if (!instructions) return c.json({ error: "instructions is required" }, 400)

  return c.json(createRecipe(name, description, category, servings, prepTimeMinutes, cookTimeMinutes, difficulty, instructions, imageUrl), 201)
})

app.delete("/api/recipes/:id", (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)

  deleteRecipe(id)
  return c.json({ ok: true })
})

const port = Number(process.env.PORT) || 3000

export default {
  port,
  fetch: app.fetch,
}