import Link from "next/link";
import React from "react";
interface BackToButtonProps{
    text: string
}
const BackToButton:React.FC<BackToButtonProps> = ({ text }) => {
  return (
    <Link
      href={"/"}
      className={`flex text-[#6B6355] items-center gap-2 text-sm font-medium mb-10 transition-opacity-70`}
    >
      <span>{`<-`}</span>
      <span>{text}</span>
    </Link>
  );
};

export default BackToButton;
