import React from "react";
interface LoremProps{
    styles: string
}
const Lorem:React.FC<LoremProps> = ({styles}) => {
  return (
    <p className={styles}>
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugiat
      voluptatem doloremque voluptates blanditiis laboriosam dolores consectetur
      veniam obcaecati omnis corporis repellendus cupiditate rerum, quidem nulla
      explicabo. Suscipit magni esse ab.
    </p>
  );
};

export default Lorem;
