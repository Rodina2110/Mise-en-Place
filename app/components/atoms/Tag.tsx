import React from 'react'
interface TagProps{
    tag: string
}
const Tag:React.FC<TagProps>= ({tag}) => {
  return (
    <div className={` z-30 text-xs px-2 py-0.5 rounded-sm font-medium text-[#1C1A16] bg-[#F5F0E8]`}>{tag}</div>
  )
}

export default Tag