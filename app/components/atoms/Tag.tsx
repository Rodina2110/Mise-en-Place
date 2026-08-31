import React from 'react'
interface TagProps{
    tag: string
    classes ?: string
}
const Tag:React.FC<TagProps>= ({tag, classes}) => {
  return (
    <div className={` z-30 text-xs px-2 py-0.5 rounded-sm font-medium text-[#1C1A16]  ${classes}`}>{tag}</div>
  )
}

export default Tag