import React from "react";
interface BackgroundImageProps{
    image: string
    children: React.ReactNode
}
const BackgroundImage:React.FC<BackgroundImageProps> = ({image, children}) => {
  return (
    <div
      className={`w-full text-white bg-cover bg-center h-full`}
      style={{ backgroundImage: `url(${image})` }}
    >
        {children}
    </div>
  );
};

export default BackgroundImage;
