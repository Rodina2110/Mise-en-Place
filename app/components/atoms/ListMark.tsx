import React from 'react'
interface ListMarkProps{
    type: string
    number?: number
}
const ListMark:React.FC<ListMarkProps> = ({type, number}) => {
  if (type == "ol"){
    return (
        <div className={` text-[#f5f0e8] bg-[#2D4A35] shrink-0 w-7 h-7 rounded-full text-xs flex items-center justify-center font-semibold mt-0.5`}>
            {number}
        </div>
    )
  }else{
    return(
        <div className={`w-3 border-t-2 border-[#b05c3a]`}></div>
    )
  }
}

export default ListMark