import React from 'react'
import { MdArrowRight } from "react-icons/md";



export default function PlantCard({image , title , category}) {
    return (
        <div className='relative w-[320px] h-[490px] rounded-[40px] overflow-hidden border border-white/20 backdrop-blur-md shadow-2xl flex flex-col justify-between'>
            <div className='absolute inset-0 bg-black/20 z-0'></div>
            {/* image here */}
            <div className='relative z-10 flex justify-center mt-2'>
                <img src={image} 
                alt={title} 
                className='w-[260px]'
                object-contain
                drop-shadow-2xl
                hover:scale-105
                transition-all
                duration-300
                />
            </div>
        <div className='relative z-10 text-white'>
            <p className='text-gray-300 text-lg'>
                {category}
            </p>

            <div className='flex items-center justify-between mt-1'>
                <h2 className='text-4xl font-light leading-tight'>
                    {title}
                </h2>

                <MdArrowRight className='cursor-pointer hover:translate-x-1 transition' />
            </div>
        </div>
        {/* Button */}
        <button className='mt-6 px-8 py-3 border border-white rounded-2xl text-xl cursor-pointer hover:bg-whitea transition-all'>
            Buy Now
        </button>

        <div className='flex items-center justify-center gap-2 mt-8'>
            <div className='w-6 h-[4px] rounded-full bg-white'></div>
            <div className='w-2 h-2 rounded-full bg-white/50'></div>
            <div className='w-2 h-2 rounded-full bg-white/50'></div>

        </div>
        </div>
    )
}
