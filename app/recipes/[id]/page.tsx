import BackgroundImage from "@/app/components/atoms/BackgroundImage";
import Mark from "@/app/components/atoms/Mark";
import QuickInformation from "@/app/components/molecules/QuickInformation";
import { getRecipes } from "@/app/lib/api/recipes";
import { recipe } from "@/app/types/recipeTypes";
import React from "react";
import RecipeList from "@/app/components/molecules/RecipeList";
import Lorem from "@/app/components/atoms/Lorem";
import Line from "@/app/components/atoms/Line";
import CardsTemplate from "@/app/components/templates/CardsTemplate";
interface RecipePageParams {
  params: Promise<{ id: string }>;
}
async function RecipePage({ params }: RecipePageParams) {
  const recipes = await getRecipes();
  const { id } = await params;
  const recipe: recipe = recipes.find((res: recipe) => res.id === Number(id));
  const remaningRecipes = recipes.filter(
    (res: recipe) => res.id !== Number(id),
  );
  return (
    <div>
      <BackgroundImage image={recipe.image}>
        <div
          className={`h-100 bg-black/30 flex flex-col justify-end py-8 px-8 md:px-16`}
        >
          <Mark>{recipe.cuisine}</Mark>
          <h1
            className={`text-4xl md:text-5xl font-semibold font-display leading-tight`}
          >
            {recipe.name}
          </h1>
        </div>
      </BackgroundImage>
      <div className={`px-6 md:px-16 py-12 max-w-5xl mx-auto`}>
        <QuickInformation
          difficulty={recipe.difficulty}
          servings={recipe.servings}
          tags={recipe.tags}
          time={recipe.cookTimeMinutes + recipe.prepTimeMinutes}
        />
        <Lorem styles="text-lg leading-relaxed mb-12 font-display text-[#6B6355]"></Lorem>
        <div className={`grid grid-cols-1 gap-12 md:grid-cols-2`}>
          <RecipeList list={recipe.ingredients} type="ingredients" />
          <RecipeList list={recipe.instructions} type="method" />
        </div>
        <div className="mt-20">
          <div className="mb-8">
            <p className="text-xs tracking-widest uppercase font-medium mb-1 text-[#b05c3a]">
              Keep Cooking
            </p>
            <h2 className="text-3xl font-semibold font-display">
              More Recipes
            </h2>
          </div>
          <Line />
          <div className="mb-8"/>
          <CardsTemplate recipes={remaningRecipes} />
        </div>
      </div>
    </div>
  );
}

export default RecipePage;
