import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './pages/Hero'
import heroImg from "./assets/heroImg.jpg"
import CustomerReviews from './pages/CustomerReviews'

export default function App() {
  return (
    <div className='min-h-screen bg-cover bg-center bg-no-repeat z-50'
    style={{ backgroundImage : `url(${heroImg})`}}
    >
      <Navbar/>
      <Hero/>
      <CustomerReviews/>
    </div>
  )
}
