import React from 'react'
import { NavData } from '../../types/nav_FooterTypes';
import Link from 'next/link';
interface NavbarProps{
    data: NavData
}
const Navbar:React.FC<NavbarProps> = ({data}) => {
  return (
    <div className={`w-full sticky top-0 z-40  font-body bg-[#F5F0E8] flex justify-between px-6 items-center md:px-12 h-16`}>
        <div>
          <Link className={`text-2xl font-display font-semibold tracking-tight text-[#2D4A35] font-`} href={data.logo.href}>{data.logo.title}</Link>
        </div>
        <div className={`hidden md:flex items-center text-sm font-medium gap-8`}>
          
          {data.links.map((link, index)=>{
            return (<Link className={`text-[#6B6355]`} key={index} href={link.href}>{link.title}</Link>)
          })}
        </div>
        <div>
          <button className={`bg-[#2D4A35] font-medium rounded-sm  py-2 text-sm text-white px-4  `}>Submit Recipe</button>
        </div>
    </div>
  )
}

export default Navbar