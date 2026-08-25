export async function getRecipes() {
    const recipes = await fetch("https://dummyjson.com/recipes")
    const res = await recipes.json()
    return res.recipes
}