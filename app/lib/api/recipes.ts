export async function getRecipes() {
    let loading = false;
    const recipes = await fetch("https://dummyjson.com/recipes")
    .then(
        (res) => res.json
    ).then(
        ()=> loading = true
    )
    return {recipes, loading}
}