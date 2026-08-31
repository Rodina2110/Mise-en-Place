import { recipe } from "@/app/types/recipeTypes";
import Link from "next/link";
import React from "react";
import BackgroundImage from "../atoms/BackgroundImage";
import Mark from "../atoms/Mark";
interface FeaturedProps {
  recipe: recipe;
}
const Featured: React.FC<FeaturedProps> = ({ recipe }) => {
  console.log(recipe.image);
  return (
    <BackgroundImage image={recipe.image}>
      <div className={`bg-black/40 px-8 md:px-16 py-16`}>
        <div className={`max-w-xl `}>
          <Mark>Recipe of the Week</Mark>

          <h1
            className={`text-[#F5F0E8] font-display text-5xl md:text-6xl font-semibold leading-none mb-4`}
          >
            {recipe.name}
          </h1>
          <p
            className={`text-[#F5F0E8] opacity-75 text-base leading-relaxed mb-2`}
          >
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto, eum
            sunt vitae recusandae accusamus in illo voluptates libero nobis
            reiciendis modi id alias cupiditate sequi rem at veritatis dicta
            optio.
          </p>
        </div>
        <div className="text-[#F5F0E8] opacity-60 flex gap-5 text-sm mb-6">
          <span className="">
            {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
          </span>
          <span>.</span>
          <span>Serves {recipe.servings}</span>
          <span>.</span>
          <span>{recipe.difficulty}</span>
        </div>
        <Link
          href={`/recipes/${recipe.id}`}
          className="bg-[#F5F0E8] text-[#2D4A35] px-6 py-3 text-sm font-semibold rounded-sm transition-opacity duration-300 hover:opacity-85"
        >
          View Recipe
        </Link>
      </div>
    </BackgroundImage>
  );
};

export default Featured;
