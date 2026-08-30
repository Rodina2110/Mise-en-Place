"use client"
import { recipe } from "@/app/types/recipeTypes";
import React, { useState } from "react";
import CardsTemplate from "../templates/CardsTemplate";

interface RecipesSectionProps{
  recipes: recipe[]
}
const RecipesSection:React.FC<RecipesSectionProps> = ({recipes}) => {

  const categories:string[] = ["All"]
  for (const recipe of recipes){
    if(!categories.includes(recipe.cuisine)){
      categories.push(recipe.cuisine)
    }
  }

  const [activeIndex, setActiveIndex] = useState(0)
  const [search, setSearch] = useState("")
  const filteredRecipes = recipes.filter((recipe)=>{
    const matchCategory = activeIndex == 0 || recipe.cuisine === categories[activeIndex]
    const matchSearch = recipe.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch

  })

  const handleInputFilter = (e:React.ChangeEvent<HTMLInputElement>)=>{
    setSearch(e.target.value)
  }
  console.log(search)
  return (
    <div id="recipes" className={`w-full px-6 md:px-12 py-16`}>
      <div>
        <p
          className={`text-xs tracking-widest uppercase font-medium mb-1 text-[#b05c3a]`}
        >
          The Collection
        </p>
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10`}
        >
          <h2 className={`text-4xl font-semibold leading-tight `}>
            All Recipes
          </h2>
          <input
          onChange={handleInputFilter}
            type="text"
            placeholder="Search recipes..."
            className={`w-full bg-[#FAF7F2]
              border-2 border-[#D4CDC0] py-2.5
              md:w-64 px-2.5 text-sm rounded-sm outline-none transition-shadow focus:ring-2 focus:ring-[##2d4a35]`}
          />
        </div>
      </div>
      <div className="flex gap-2 flex-wrap mb-10">
        {categories.map((category, index)=>{
          return <button key={index} onClick={()=> setActiveIndex(index)} className={`
            ${activeIndex == index ? "bg-[#2D4A35] border-[#2D4A35] text-white":
            "bg-[#FAF7F2] border-[#D4CDC0] text-[#6b6355]"}
            px-4 py-1.5 text-sm font-medium
             rounded-sm transition-all 
              border-2 
              `}>{category}</button>
        })}
      </div>
      <CardsTemplate recipes={filteredRecipes}/>
    </div>
  );
};

export default RecipesSection;
