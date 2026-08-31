import Link from 'next/link';
import React from 'react'
import Difficulty from './Difficulty';
import Tag from '../atoms/Tag';
import BackToButton from '../atoms/BackToButton';
import Line from '../atoms/Line';
interface QuickInformationProps{
    tags: string[]
    time: number
    servings: number
    difficulty: string
}
const QuickInformation:React.FC<QuickInformationProps> = ({tags, time, servings, difficulty}) => {
  return (
                <section>
                <BackToButton text={"Back to recipes"}/>
                <div className={`flex flex-wrap gap-8 pb-8 items-center`}>
                    <div className={`flex gap-8`}>
                        <div>
                            <p className={`text-xs tracking-widest uppercase mb-1 text-[#6b6355]`}>Time</p>
                            <p className={`font-medium`}>{time} min</p>
                        </div>
                        <div>
                            <p className={`text-xs tracking-widest uppercase mb-1 text-[#6b6355]`}>Serves</p>
                            <p className={`font-medium`}>{servings}</p>
                        </div>
                        <div>
                            <p className={`text-xs tracking-widest uppercase mb-1 text-[#6b6355]`}>Difficulty</p>
                            <div className={`text-[#6B6355] text-xs ml-1`}>
                                <Difficulty difficulty={difficulty}/>
                            </div>
                        </div>
                    </div>
                    <div className={`flex gap-1.5 items-center ml-auto`}>
                        {tags.map((tag,idx)=>{
                            return <Tag classes={`bg-[#EDE8DE] text-[#6b6355]`} tag={tag } key={idx}/>
                        })}
                    </div>

                </div>
                <Line/>
            </section>
  )
}

export default QuickInformation