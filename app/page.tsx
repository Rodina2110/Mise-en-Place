import Navbar from "./components/molecules/Navbar";
import NavbarData from "../public/DataFiles/NavbarData.json"
import Featured from "./components/molecules/Featured";
import { getRecipes } from "./lib/api/recipes";

export default async function Home() {
  const recipes = await getRecipes() 

  return (
    <>
    <Navbar data={NavbarData}/>
    <Featured recipe={recipes[0]}/>
    </>
    
  );
}
