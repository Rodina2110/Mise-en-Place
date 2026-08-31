import Image from "next/image";
import React from "react";
import Tag from "../atoms/Tag";
import { log } from "next/dist/server/typescript/utils";
interface ImageContainerProps {
  image: string;
  name: string;
  tags: string[];
}
const ImageContainer: React.FC<ImageContainerProps> = ({
  image,
  name,
  tags,
}) => {
  return (

    <div>
      <div className={`relative w-full top-3 left-3 `}>
        <div className="absolute flex gap-0.5 flex-wrap pr-3">
          {tags.map((tag: string, index) => {
          return (
              <Tag classes="bg-[#F5F0E8]" key={index} tag={tag} />
          );
        })}  
        </div>
        
      </div>

      <Image
        width={600}
        height={400}
        className={`w-full h-full transition-transform duration-500 group-hover:scale-105`}
        src={image}
        alt={name}
      />
    </div>
  );
};

export default ImageContainer;
