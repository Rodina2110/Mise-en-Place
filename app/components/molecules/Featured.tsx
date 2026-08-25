import { recipe } from '@/app/types/recipeTypes';
import React from 'react'
interface FeaturedProps{
    recipe: recipe
}
const Featured:React.FC<FeaturedProps> = ({recipe}) => {
  return (
    <div className={`w-full bg-[url(${recipe.image})] bg-cover bg-center`}>

    </div>
  )
}

export default Featured