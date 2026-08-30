import Navbar from "./components/molecules/Navbar";
import NavbarData from "../public/DataFiles/NavbarData.json"
import Featured from "./components/molecules/Featured";
import { getRecipes } from "./lib/api/recipes";
import RecipeCard from "./components/organisms/RecipeCard";
import CardsTemplate from "./components/templates/CardsTemplate";
import RecipesSection from "./components/molecules/RecipesSection";

export default async function Home() {
  const recipes = await getRecipes() 

  return (
    <>
    <Navbar data={NavbarData}/>
    <Featured recipe={recipes[6]}/>
    {/* <RecipeCard recipe={recipes[0]}/> */}
    {/* <CardsTemplate recipes={recipes}/> */}
    <RecipesSection recipes={recipes}/>
    </>
    
  );
}
