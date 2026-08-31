import BackgroundImage from '@/app/components/atoms/BackgroundImage';
import { getRecipes } from '@/app/lib/api/recipes';
import { recipe } from '@/app/types/recipeTypes';
import React from 'react'
interface RecipePageParams{
    params: Promise<{id: string}>
}
async function RecipePage({params}:RecipePageParams){
    const recipes = await getRecipes()
    const {id} = await params
    const recipe:recipe =recipes.find((res:recipe)=> res.id === Number(id))

  return (
    <div>
        <BackgroundImage image={recipe.image}>
            <div>
                
            </div>
        </BackgroundImage>
    </div>
  )
}

export default RecipePage