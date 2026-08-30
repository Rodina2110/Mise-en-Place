import React from 'react'
interface DifficultyProps{
    difficulty: string
}
const Difficulty:React.FC<DifficultyProps> = ({difficulty}) => {
    return(
        <div className={`flex gap-1 items-center`}>
            <div className="*:rounded-full *:w-2 *:h-2  flex gap-1">
                <div className={`${difficulty ? "bg-[#B05C3A]" : "bg-[#D4CDC0]"}`}></div>
                <div className={`${(difficulty.toLowerCase() == "hard" || difficulty.toLowerCase() == "medium")? "bg-[#B05C3A]": "bg-[#D4CDC0]"}`}></div>
                <div className={`${difficulty.toLowerCase() =="hard" ? "bg-[#B05C3A]": "bg-[#D4CDC0]"}`}></div>
            </div>
            <div>{difficulty}</div>
        </div>
    )
}

export default Difficulty