import React from "react";
interface BackgroundImageProps{
    image: string
    classes?: string
    children: React.ReactNode
}
const BackgroundImage:React.FC<BackgroundImageProps> = ({image, children, classes}) => {
  return (
    <div
      className={`w-full text-white bg-cover bg-center h-full ${classes}`}
      style={{ backgroundImage: `url(${image})` }}
    >
        {children}
    </div>
  );
};

export default BackgroundImage;
