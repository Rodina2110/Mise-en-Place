import { recipe } from '@/app/types/recipeTypes';
import React from 'react'
import Difficulty from './Difficulty';
import Lorem from '../atoms/Lorem';
interface CardInformationProps{
    recipe: recipe
}
const CardInformation:React.FC<CardInformationProps> = ({recipe}) => {
  return (
    <div className={`w-full  p-5`}>
        <div className={`flex justify-between items-center`}>
            <span className={`text-[#b05c3a]`}>{recipe.cuisine}</span>
            <Difficulty difficulty={recipe.difficulty}/>
        </div>
        <div>
            <h3 className={`text-xl  font-semibold leading-snug mb-2 transition-colors group-hover:text-[#2d4a35]`}>{recipe.name}</h3>
            <Lorem styles={`text-sm text-[#6b6355] leading-relaxed line-clamp-2 mb-4`}/>
            <div>
                <div className={`flex gap-1 text-xs text-[#6b6355]`}>
                    <span>{recipe.cookTimeMinutes + recipe.prepTimeMinutes} min</span>
                    <span>serves {recipe.servings}</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CardInformation