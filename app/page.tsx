import Navbar from "./components/molecules/Navbar";
import NavbarData from "../public/DataFiles/NavbarData.json"
export default function Home() {
  return (
    <Navbar data={NavbarData}/>
  );
}
