import React from 'react'
import TestimonialCard from '../Components/TestimonialCard'

export default function CustomerReviews() {
  return (
    <div>
      {/* written */}
      <TestimonialCard />


      {/* Chatgpt */}
<div
  className="
    w-[340px]
    h-[320px]
    bg-white/10
    backdrop-blur-lg
    border
    border-white/20
    shadow-2xl
    p-8
    text-white
  "
  style={{
    clipPath:
      "polygon(0 12%, 35% 12%, 50% 0%, 65% 12%, 100% 12%, 100% 100%, 0 100%)",
  }}
>
  <h1 className="text-4xl font-bold">
    Shelly Russel
  </h1>

  <p className="mt-6 text-gray-300">
    Absolutely loving these plants.
  </p>
</div>
    </div>
  )
}
