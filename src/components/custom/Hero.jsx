import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
      {/* Globe Image */}
      <div className='mb-2'>
        <img 
          src="/earth-globe.png" 
          alt="Earth Globe" 
          className='w-28 h-28 object-contain'
        />
      </div>

      <h1 className='font-extrabold text-[50px] text-center mt-5'>
        <span className='text-[#f56551]'>Plan Your Dream Journey with AI: </span>
        Custom Itineraries Tailored Just for You
      </h1>

      <p className='text-xl text-gray-500 text-center'>
        Your intelligent travel companion, creating personalized trip plans based on your interests, budget, and travel style.
      </p>

      <Link to={'/create-trip'}>
        <Button className='bg-[#f56551] hover:bg-[#e55440] text-white px-8 py-6 text-lg rounded-full'>
          Start Planning, It's Free
        </Button>
      </Link>

      {/* <img src="/landing.png" alt="Travel Preview" className='w-[750px] mt-5' /> */}
    </div>
  )
}

export default Hero