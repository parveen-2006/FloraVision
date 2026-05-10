import React from 'react'
import { FaRegCirclePlay } from "react-icons/fa6";
import { HiDotsHorizontal } from "react-icons/hi";
import PlantCard from './PlantCard';
import indoorPlant from '../assets/indoorPlant.png'


export default function HeroBanner() {
  return (
    <>
      <section className='relative min-h-[90vh] flex items-center justify-between px-8 md:px-16 overflow-hidden'>

        {/* left */}
        <div className="max-w-3xl text-white z-10">
          <h1 className='text-6xl md:text-8xl lg:text-[118px] font-semibold leading-none'>
            Earth's Exhale
          </h1>
          <p className='text-gray-300 text-lg md:text-xl mt-6 max-w-2xl leading-relaxed'>
            "Eath's Exhale" symbolizes the purity and vitality of the
            Earth's natural environment and its essential role in sustaining life.
          </p>

          <div className='flex items-center gap-6 mt-10'>
            <button className='px-10 py-3 border border-white rounded-2xl text-xl hover:bg-white hover:text-black transition all duration-300'>Buy Now</button>
          

          <div className="flex items-center gap-4 cursor-pointer group">
            <div className=' rounded-full border  flex items-center text-3xl'>
              <FaRegCirclePlay className='w-16 h-16' />
            </div>
            <div>
              <h3 className='font-indie text-2xl flex items-center gap-1'>
                Live Demo
                <HiDotsHorizontal />
              </h3>
            </div>
          </div>
          </div>
        </div>

        {/* right  */}
        <div className=' lg:block relative z-10'>
          <PlantCard 
          image={indoorPlant}
          title="Aglaonema plant"
          category="Indoor plant"
          />
        </div>


      </section>
    </>
  )
}
