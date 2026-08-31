"use client"
import { recipe } from '@/app/types/recipeTypes';
import React from 'react'
import ImageContainer from '../molecules/ImageContainer';
import CardInformation from '../molecules/CardInformation';
import { useRouter } from 'next/navigation';

interface recipeCardProps{
    recipe: recipe
}
const RecipeCard:React.FC<recipeCardProps> = ({recipe}) => {
  const router = useRouter()
  const handleClick = () =>{
    router.push(`/recipes/${recipe.id}`)
  }
  return (
    <div className={`group w-full cursor-pointer rounded-sm overflow-hidden transition-transform duration-300 hover:-translate-y-1 border-[#D4CDC0] border-2`}
    onClick={handleClick}>
        <ImageContainer image={recipe.image} name={recipe.name} tags={recipe.tags}/>
        <CardInformation recipe={recipe}/>

    </div>
  )
}

export default RecipeCard