import { footerData } from '@/app/types/nav_FooterTypes';
import Link from 'next/link';
import React from 'react'
interface FooterProps{
    data: footerData
}
const Footer:React.FC<FooterProps> = ({data}) => {
  return (
    <div className={`flex flex-col md:flex-row items-center gap-4 justify-between px-8 md:px-16 py-10 mt-8 text-sm border-t-2 border-t-[#D4CDC0] `}>
        <div>
            <Link className={`font-display font-bold text-xl text-[#2D4A35]`} href={data.logo.href}>{data.logo.title}</Link>
        </div>
        <div>
            <p className={`text-[#6B6355]`}>{data.text}</p>
        </div>
        <div>
            <div className={`w-full flex gap-5 items-center`}>
                {data.links.map((link,index)=>{
                    return <Link className={`text-[#6B6355]`} key={index} href={link.href}>{link.title}</Link>
                })}
            </div>
        </div>
    </div>
  )
}

export default Footer