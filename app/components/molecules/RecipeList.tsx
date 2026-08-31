import React from "react";
import ListMark from "../atoms/ListMark";
import Line from "../atoms/Line";
interface IngredientsProps {
  list: string[];
  type: string;
}
const RecipeList: React.FC<IngredientsProps> = ({ list, type }) => {
  return (
    <div>
      <h2 className={`text-2xl font-semibold mb-6 font-display`}>
        {type === "ingredients" ? "ingredients" : "Method"}
      </h2>
      <ul className={`space-y-3`}>
        {list.map((item, index) => {
          return (
            <div key={index}>
              <div className="flex items-center gap-3 text-sm py-2">
                <ListMark
                  type={type === "ingredients" ? "ul" : "ol"}
                  number={type !== "ingredients" ? index + 1 : 0}
                />
                <li className={`flex gap-3 text-sm py-2`}>{item}</li>
              </div>
              {type === "ingredients" && (
              <Line/>)}
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default RecipeList;
