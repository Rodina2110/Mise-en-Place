import { recipe } from '@/app/types/recipeTypes';
import React from 'react'
import ImageContainer from '../molecules/ImageContainer';
import CardInformation from '../molecules/CardInformation';
interface recipeCardProps{
    recipe: recipe
}
const recipeCard:React.FC<recipeCardProps> = ({recipe}) => {
  return (
    <div className={`group w-full cursor-pointer rounded-sm overflow-hidden transition-transform duration-300 hover:-translate-y-1 border-[#D4CDC0] border-2`}>
        <ImageContainer image={recipe.image} name={recipe.name} tags={recipe.tags}/>
        <CardInformation recipe={recipe}/>

    </div>
  )
}

export default recipeCard