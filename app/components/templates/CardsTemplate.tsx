import { recipe } from '@/app/types/recipeTypes';
import React from 'react'
import RecipeCard from '../organisms/RecipeCard';
interface CardsTemplateProps{
    recipes: recipe[]
}
const CardsTemplate:React.FC<CardsTemplateProps> = ({recipes}) => {
  return (
    <div className={`grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 `}>
        {recipes.map((recipe,index)=>{
            return <RecipeCard key={index} recipe={recipe}/>
        })}
    </div>
  )
}

export default CardsTemplate