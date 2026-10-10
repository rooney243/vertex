import Image from 'next/image'
import React from 'react'
import GetStartedButton from './GetStartedButton'

const TeachHero = () => {
  return (
<div className="relative w-full h-screen overflow-hidden">

  <Image
    src="/teaching/teachinggg.jpg"
    alt=""
    width={2000}
    height={1028}
    className="w-full h-full object-cover"
  />

  <div className="absolute inset-0 bg-black/30" />

  <div className="absolute inset-0 flex items-center">
    <div className="flex flex-col gap-4 px-6 md:px-16 max-w-2xl text-white">
      
      <h2 className="text-4xl md:text-6xl font-bold leading-tight">
        Come teach
      </h2>
      <h2 className="text-4xl md:text-6xl font-bold leading-tight">
        with us
      </h2>

      <span className="text-lg md:text-xl opacity-90">
        Become an instructor and change lives
      </span>
      <span className="text-lg md:text-xl opacity-90">
        — including your own
      </span>

       <GetStartedButton/>

    </div>
  </div>

</div>

  )
}

export default TeachHero