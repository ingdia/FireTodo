import React from 'react'

interface HeroProps {
  userEmail: string;
}

function Hero({ userEmail }: HeroProps) {
  return (
    <div className='flex flex-col justify-center items-center'>
      <div className='text-white flex flex-row justify-start'>
        <h1 className='text-3xl font-bold mb-6'>Hello, {userEmail}</h1>
      </div>
      <div className='flex flex-row justify-center items-center'>
        <p>Boost Your Productivity, Effortlessly!</p>
      </div>
      <div className='flex flex-row justify-center items-center'>
        <p>Smart task management built to help you focus and finish faster.</p>
      </div>
      <div className='flex flex-row justify-center items-center'>
        <p>Keep your mind clear and your day organized!</p>
      </div>
    </div>
  )
}

export default Hero
