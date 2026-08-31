import React from "react";
interface MarkProps {
  children: React.ReactNode;
}
const Mark = ({ children }: MarkProps) => {
  return (
    <p
      className={`text-xs w-fit bg-[#B05C3A] tracking-widest uppercase font-medium mb-4 px-2 py-1 rounded-sm text-white`}
    >
      {children}
    </p>
  );
};

export default Mark;
