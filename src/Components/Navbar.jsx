import React from 'react'
import plant from '../assets/plant.png'
import { Link } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { IoMdArrowDropdown } from "react-icons/io";
import { BiMenuAltRight } from "react-icons/bi";
import { RiShoppingBag4Line } from "react-icons/ri";

export default function Navbar() {

    const navigationLinks = [
        {
            path: "/",
            section: "Home",
        },
        {
            path: "/plants",
            section: "Plants type",
            icons: <IoMdArrowDropdown />
        },
        {
            path: "/more",
            section: "More",
        },
        {
            path: "/contact",
            section: "Contact",

        },
    ]


    const icons = [
        { icon: <CiSearch /> },
        { icon: <RiShoppingBag4Line /> },
        { icon: <BiMenuAltRight /> },

    ]



    return (
        <div className='p-4 flex justify-between items-center'>
            <div className="logo flex justify-center items-center">
                <img src={plant}
                    alt="plantLogo"
                    className='h-[48px]
                 w-[48px] cursor-pointer'
                />
                <h1 className='text-[28px] font-bold text-zinc-300 '>FloraVision.</h1>
            </div>
            <div className='menu-links flex justify-between items-center gap-20 text-zinc-300'>
                {navigationLinks.map((link, index) => {
                    return <div key={index} className='flex gap-2 items-center font-indie'>
                        <Link to={link.path}
                        >{link.section}</Link>
                        {link.icons}
                    </div>
                })}
            </div>
            <div className='icons flex items-center justify-center gap-10 text-zinc-300 text-2xl' >
                {icons.map((v, k) => {
                    return <div key={k}
                        className='h-[26px] w-[26px] opacity-75'>{v.icon}</div>
                })}
            </div>
        </div>
    )
}